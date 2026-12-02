#!/usr/bin/env bash
# Lanzador headless con GPU real para Umbral Vision (motor WebGL2).
#
# Por qué existe: chrome-headless-shell (el binario que Playwright usa por
# defecto en modo headless) NO tiene aceleración por GPU — renderiza con
# SwiftShader, es decir en CPU. Con este motor eso significa ~10x más lento y
# los 16 hilos al 100 % (94 °C de Tctl). Este script usa el binario completo de
# Chromium con --headless=new + ANGLE/Vulkan, que sí toma la Radeon (radv),
# y lo encierra en topes duros para que ningún bucle de render pueda colgar la
# máquina.
#
# Uso:
#   scripts/headless-gpu.sh <url-o-ruta> [salida.png] [flags extra de chrome...]
#
# Variables de entorno:
#   UMBRAL_CPU_LIMIT    CPU-segundos permitidos por proceso   (45)
#   UMBRAL_WALL_LIMIT   segundos de reloj antes de matar      (90)
#   UMBRAL_CPUQUOTA     cuota total de CPU del scope          (300%)
#   UMBRAL_CHROME       ruta al binario de chromium
#   UMBRAL_VTIME        ms de virtual-time-budget             (6000)

set -euo pipefail

CHROME="${UMBRAL_CHROME:-$HOME/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome}"
CPUSEC="${UMBRAL_CPU_LIMIT:-45}"
WALL="${UMBRAL_WALL_LIMIT:-90}"
QUOTA="${UMBRAL_CPUQUOTA:-300%}"
VTIME="${UMBRAL_VTIME:-6000}"

if [[ "${1:-}" == "--inner" ]]; then
  shift
  PAGE="${1:?uso: headless-gpu.sh <url-o-ruta> [salida.png]}"
  OUT="${2:-/tmp/umbral-shot.png}"
  # El perfil lo crea y lo borra el proceso externo (el trap aquí no sobrevive
  # al exec de chrome).
  PROFILE="${UMBRAL_PROFILE:?}"

  # ulimit -t: mata el proceso si consume más CPU-segundos que el tope,
  # sin importar cuánto tiempo de reloj lleve girando.
  ulimit -t "$CPUSEC"

  exec timeout -k 5 "$WALL" "$CHROME" \
    --headless=new \
    --no-sandbox \
    --use-gl=angle --use-angle=vulkan --enable-features=Vulkan --enable-gpu \
    --hide-scrollbars --disable-dev-shm-usage --mute-audio \
    --user-data-dir="$PROFILE" \
    --window-size=1280,720 \
    --virtual-time-budget="$VTIME" \
    --screenshot="$OUT" \
    "$PAGE" "${@:3}"
fi

PAGE="${1:?uso: headless-gpu.sh <url-o-ruta> [salida.png] [flags extra]}"
OUT="${2:-/tmp/umbral-shot.png}"

# Perfil temporal creado aquí para poder borrarlo siempre, también cuando el
# scope de systemd mata chrome por cuota.
export UMBRAL_PROFILE="$(mktemp -d /tmp/umbral-headless-XXXXXX)"
trap 'rm -rf "$UMBRAL_PROFILE"' EXIT INT TERM

if command -v systemd-run >/dev/null 2>&1; then
  # Scope con cuota de CPU y techo de memoria: aunque el render se desboque,
  # deja núcleos libres para el escritorio.
  systemd-run --user --scope --quiet \
    -p CPUQuota="$QUOTA" -p MemoryMax=4G \
    -- "$0" --inner "$PAGE" "$OUT" "${@:3}"
else
  "$0" --inner "$PAGE" "$OUT" "${@:3}"
fi
