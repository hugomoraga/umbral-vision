#!/usr/bin/env bash
# Instala (o retira) un shim en el binario chrome-headless-shell de Playwright
# para que CUALQUIER herramienta que lo lance — opencode, Playwright, un script
# suelto — use el Chromium completo con GPU real (ANGLE/Vulkan) en vez de
# SwiftShader (render por CPU, ~12x más lento y los 16 hilos al 100 %).
#
# Tres capas, porque cambiar el flag GPU no evita que se cuelgue:
#   1. GPU: delega en el Chromium completo con ANGLE/Vulkan y filtra los flags
#      que fuerzan rasterizado por software.
#   2. Cuota: corre el navegador en un scope de systemd con CPUQuota, así un
#      bucle de render nunca puede tomar todos los núcleos.
#   3. Orfandad: si el proceso que lanzó el navegador muere, el shim lo mata en
#      vez de dejarlo girando horas (fue el caso del 25-nov).
#
# Uso:
#   scripts/headless-shim-install.sh            # instala / repara
#   scripts/headless-shim-install.sh --check    # solo informa del estado
#   scripts/headless-shim-install.sh --uninstall
#
# Hay que repetirlo cuando Playwright actualice de build (aparece un
# chromium_headless_shell-XXXX nuevo). El shim lo detecta con --check.

set -euo pipefail

PLAYWRIGHT_DIR="${PLAYWRIGHT_DIR:-$HOME/.cache/ms-playwright}"
CHROME_REAL="${UMBRAL_CHROME:-$HOME/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome}"
MODE="${1:-install}"

shopt -s nullglob
TARGETS=("$PLAYWRIGHT_DIR"/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell)

if [[ ${#TARGETS[@]} -eq 0 ]]; then
  echo "No encontré ningún chrome-headless-shell en $PLAYWRIGHT_DIR" >&2
  exit 1
fi

status() {
  local t="$1"
  if [[ -f "$t.real" ]]; then
    echo "  con shim    $(basename "$(dirname "$(dirname "$t")")")"
  elif [[ -x "$t" ]] && head -c 2 "$t" | grep -q '#!'; then
    echo "  con shim    $(basename "$(dirname "$(dirname "$t")")") (sin respaldo .real)"
  else
    echo "  original    $(basename "$(dirname "$(dirname "$t")")")"
  fi
}

case "$MODE" in
  --check|check)
    echo "Binario con GPU: $CHROME_REAL"
    [[ -x "$CHROME_REAL" ]] && echo "  OK: existe y es ejecutable" || echo "  FALTA"
    for t in "${TARGETS[@]}"; do status "$t"; done
    exit 0
    ;;
  --uninstall|uninstall)
    for t in "${TARGETS[@]}"; do
      if [[ -f "$t.real" ]]; then mv -f "$t.real" "$t"; echo "restaurado: $t"; fi
    done
    exit 0
    ;;
esac

[[ -x "$CHROME_REAL" ]] || { echo "No existe el Chromium completo: $CHROME_REAL" >&2; exit 1; }

for t in "${TARGETS[@]}"; do
  # Respaldo una sola vez: si ya hay .real, el shim está instalado y solo se
  # reescribe (permite cambiar la receta sin perder el original).
  if [[ ! -f "$t.real" ]]; then
    mv -f "$t" "$t.real"
  fi

  cat > "$t" <<SHIM
#!/usr/bin/env bash
# Shim de rendimiento — generado por umbral-vision/scripts/headless-shim-install.sh
# Reinstalar tras cada actualización de Playwright (cambia el número de build).
set -uo pipefail

REAL="${CHROME_REAL}"
QUOTA="\${UMBRAL_CPUQUOTA:-400%}"     # techo total de CPU del navegador
MEM="\${UMBRAL_MEMMAX:-4G}"
GPU_FLAGS=(--use-gl=angle --use-angle=vulkan --enable-features=Vulkan --enable-gpu)

# --- Capa 2: cuota de CPU/memoria vía scope de systemd (una sola vez) --------
if [[ -z "\${UMBRAL_SCOPED:-}" ]] && command -v systemd-run >/dev/null 2>&1; then
  export UMBRAL_SCOPED=1
  # Guardamos el PID de quien nos lanzó: dentro del scope el padre pasa a ser
  # systemd-run, así que la orfandad se detecta por este PID, no por PPID.
  export UMBRAL_LAUNCHER="\${UMBRAL_LAUNCHER:-\$PPID}"
  exec systemd-run --user --scope --quiet -p CPUQuota="\$QUOTA" -p MemoryMax="\$MEM" -- "\$0" "\$@"
fi

# --- Capa 1: filtrar flags de software rendering e inyectar GPU --------------
args=()
for a in "\$@"; do
  case "\$a" in
    --use-angle=*|--use-gl=*|--enable-unsafe-swiftshader|--disable-gpu|\
    --disable-gpu-compositing|--disable-software-rasterizer|\
    --ignore-gpu-blocklist|--disable-gpu-sandbox)
      continue ;;
    --type=*)                       # subproceso de Chrome: pasar tal cual
      exec "\$REAL" "\$@" ;;
  esac
  args+=("\$a")
done

"\$REAL" "\${GPU_FLAGS[@]}" "\${args[@]}" &
child=\$!
launcher="\${UMBRAL_LAUNCHER:-\$(ps -o ppid= -p \$\$ | tr -d ' ')}"

# Perfil temporal de este navegador: sirve para matar también a los procesos
# nietos (zygote, renderers) que no cuelgan directamente del padre.
profile=""
for a in "\${args[@]}"; do
  case "\$a" in --user-data-dir=*) profile="\${a#--user-data-dir=}" ;; esac
done

# --- Capa 3: si quien nos lanzó desaparece, no dejamos huérfanos ------------
(
  while kill -0 "\$child" 2>/dev/null; do
    sleep 3
    if [[ -n "\$launcher" ]] && ! kill -0 "\$launcher" 2>/dev/null; then
      kill -TERM "\$child" 2>/dev/null
      sleep 2
      if [[ -n "\$profile" ]]; then
        for p in \$(pgrep -f -- "\$profile" 2>/dev/null); do
          [[ "\$p" == "\$\$" ]] && continue
          kill -KILL "\$p" 2>/dev/null
        done
      fi
      pkill -KILL -P "\$child" 2>/dev/null
      kill -KILL "\$child" 2>/dev/null
      break
    fi
  done
) &
watchdog=\$!

wait "\$child"; rc=\$?
kill "\$watchdog" 2>/dev/null
exit "\$rc"
SHIM
  chmod +x "$t"
  echo "shim instalado: $t"
done

echo
echo "Verificación:"
for t in "${TARGETS[@]}"; do status "$t"; done
