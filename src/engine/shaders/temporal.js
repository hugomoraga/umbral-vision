/**
 * Temporal Veil — sistema temporal con feedback de framebuffer.
 *
 * Familia: Temporal Systems.
 * Técnica propia: ping-pong de buffers, acumulación temporal, zoom/rotación
 * del frame anterior, distorsión procedural y emisores de filamentos. Genera
 * estelas que evolucionan a partir de su propio historial.
 */

import { FRAG_HEADER, HASH, SIMPLEX, PALETTE } from './common.js';
import { FULLSCREEN_VERT } from './post.js';

export const TEMPORAL_VERT = FULLSCREEN_VERT;

export const TEMPORAL_FRAG = `${FRAG_HEADER}
in vec2 vUv;

uniform sampler2D uPrev;
uniform vec2 uResolution;
uniform float uTime;
uniform float uDt;
uniform float uDecay;
uniform float uZoom;
uniform float uRotation;
uniform float uWarp;
uniform float uDensity;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uSeed;
uniform int uVariant;

uniform float uAudioBass;
uniform float uAudioMid;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${HASH}
${SIMPLEX}
${PALETTE}

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  vec2 c = vUv - 0.5;
  float t = uTime;
  float a = uAudioAmount;

  vec3 previous = texture(uPrev, vUv).rgb;

  // Campo procedural: filamentos radiales deformados por ruido.
  vec2 q = c * (2.0 + uZoom * 0.6);
  q = rot2(t * 0.035 + uRotation * 0.4 + uSeed) * q;
  float f = fbm3(vec3(q * 1.7, t * 0.06), 4) + snoise(vec3(q * 4.0, t * 0.11)) * 0.35;
  q += uWarp * 0.09 * vec2(sin(q.y * 4.0 + t * 0.5), cos(q.x * 4.0 - t * 0.4));
  float r = length(q);

  float ring = 0.0;
  float filaments = 0.0;
  float glowMask = 0.0;

  if (uVariant == 4) {
    // Datamosh: bandas horizontales con bloques desplazados, algunos tramos
    // brillantes y scanlines. El negro entre bandas es parte del look.
    vec2 grid = vec2(52.0, 26.0);
    vec2 cell = floor(vUv * grid);
    float tick = floor(t * (2.0 + uAudioMid * a * 5.0));
    float rowSeed = hash11(cell.y * 17.0 + tick * 3.1 + uSeed);
    float blockRand = hash12(cell + vec2(tick * 0.7, tick * 1.3));
    float rowActive = step(0.45, rowSeed);
    float band = step(0.2, hash11(cell.y * 5.3 + floor(t * 0.4)));
    float gate = rowActive * band;

    float shift = (rowSeed - 0.5) * (0.2 + uWarp * 0.25 + uKick * a * 0.3) * rowActive;
    vec2 sampleUv = vec2(clamp(vUv.x + shift, 0.0, 1.0), vUv.y);
    sampleUv.y += (blockRand - 0.5) * 0.012;
    // Muestreo pixelado: conserva los bordes duros del datamosh.
    vec2 texel = 1.0 / uResolution;
    vec2 snappedUv = (floor(sampleUv / texel) + 0.5) * texel;
    vec3 prev = texture(uPrev, snappedUv).rgb;

    float chunk = step(0.35, hash11(floor(cell.x * 0.34) + rowSeed * 9.0));
    float holes = step(0.12, hash11(cell.x * 3.1 + cell.y * 7.7 + tick));
    float pixel = hash12(floor(vUv * uResolution * 0.35) + tick * 2.3);
    float blocks = step(0.45, blockRand) * chunk * holes * gate * (0.6 + 0.4 * pixel);
    float bright = step(0.8, blockRand) * holes * gate * (0.7 + 0.3 * pixel);
    float streak = step(0.6, hash11(cell.y * 3.7 + tick))
      * step(0.55, hash11(cell.x * 7.3 + tick * 1.9)) * gate;
    float scan = smoothstep(0.72, 1.0, 0.5 + 0.5 * sin(vUv.y * uResolution.y * 0.9 + t * 22.0)) * 0.08;
    float emit = blocks * (0.45 + blockRand * 0.55) + bright * 0.75 + streak * 0.35 + scan;

    vec3 base = fluidColor(fract(uHue + rowSeed * 0.1), uSaturation * 0.8);
    vec3 color = mix(vec3(1.0), base, 0.4);
    vec3 emission = color * emit * uGlow;
    emission *= 0.75 + uKick * a * 1.5 + uAudioHigh * a * 0.6;

    float datamoshDecay = clamp(uDecay - 0.26, 0.4, 0.72);
    vec3 col = prev * datamoshDecay + emission;
    col = col / (1.0 + col * 0.9);
    col = pow(max(col, 0.0), vec3(1.1)) * 1.3;
    outColor = vec4(min(col, vec3(2.2)), 1.0);
    return;
  }

  if (uVariant == 1) {
    // Eco: anillos concéntricos amplios.
    ring = 0.5 + 0.5 * sin(r * 30.0 - t * 0.72 + f * 2.0 + uAudioMid * a * 3.0);
    filaments = pow(ring, 14.0) * smoothstep(1.5, 0.05, r);
    filaments *= 0.6 + 0.4 * smoothstep(-0.2, 0.8, f);
    glowMask = exp(-r * 1.8) * (0.10 + uAudioRms * a * 0.22);
  } else if (uVariant == 2) {
    // Smear: estelas direccionales.
    float streak = 0.5 + 0.5 * sin(q.x * 14.0 + f * 4.0 + t * 0.6);
    filaments = pow(streak, 7.0) * smoothstep(1.4, 0.0, r);
    filaments *= 0.45 + 0.55 * (0.5 + 0.5 * sin(q.y * 6.0 - t * 0.4));
    glowMask = exp(-r * 3.4) * (0.06 + uAudioRms * a * 0.18);
  } else if (uVariant == 3) {
    // Túnel: profundidad radial con anillos que se acercan.
    float depth = 0.35 / (r + 0.18);
    ring = 0.5 + 0.5 * sin(depth * 8.0 - t * 1.8 + f * 3.0 + uAudioMid * a * 4.0);
    filaments = pow(ring, 8.0) * smoothstep(1.3, 0.05, r);
    filaments *= 0.5 + 0.5 * smoothstep(-0.4, 0.7, f);
    glowMask = exp(-r * 5.0) * (0.16 + uAudioRms * a * 0.28);
  } else {
    ring = 0.5 + 0.5 * sin(r * 19.0 - t * 1.25 + f * 5.0 + uAudioMid * a * 4.0);
    filaments = pow(ring, 9.0);
    filaments *= 1.0 + uAudioBass * a * 0.9;
    filaments *= smoothstep(1.25, 0.1, r);
    filaments *= 0.4 + 0.6 * smoothstep(-0.4, 0.7, f);
    glowMask = exp(-r * 2.8) * (0.08 + uAudioRms * a * 0.25);
  }

  vec3 hueColor = fluidColor(fract(uHue + r * 0.22 + f * 0.08 + t * 0.004), uSaturation);
  vec3 emission = hueColor * (filaments * uDensity + glowMask * 0.04) * uGlow;
  emission *= 0.7 + uKick * 1.25 + uAudioHigh * a * 0.35;

  // El frame anterior se zoom-ea, rota y distorsiona suavemente.
  float variantZoom = uVariant == 3 ? 1.9 : (uVariant == 2 ? 0.35 : (uVariant == 1 ? 0.7 : 1.0));
  float variantRot = uVariant == 3 ? 1.7 : (uVariant == 2 ? 0.5 : 1.0);
  float zoom = 1.0 - uZoom * 0.0045 * variantZoom - uAudioBass * a * 0.006 - uKick * a * 0.008;
  float angle = uRotation * 0.006 * variantRot + sin(t * 0.07) * 0.0015;
  vec2 warped = 0.5 + rot2(angle) * (c * zoom);
  warped += uWarp * 0.0012 * vec2(
    snoise(vec3(vUv * 3.0, t * 0.13)),
    snoise(vec3(vUv * 3.0 + 11.3, t * 0.11))
  );
  float aberration = 0.0009 + uAudioHigh * a * 0.0016;
  vec3 prev;
  prev.r = texture(uPrev, warped + c * aberration).r;
  prev.g = texture(uPrev, warped).g;
  prev.b = texture(uPrev, warped - c * aberration).b;

  vec3 color = prev * uDecay + emission;
  // Techo suave para evitar acumulación infinita.
  color = color / (1.0 + color * 0.55);
  color = min(color, vec3(2.2));

  outColor = vec4(color, 1.0);
}
`;
