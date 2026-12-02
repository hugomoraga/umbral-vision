/**
 * Burst — estallido radial de partículas y rayos.
 *
 * Familia: Kinetic Geometry.
 * Fullscreen shader: rayos radiales, anillo de partículas, núcleo brillante y
 * warp angular. Pensado para el grade Nocturne.
 */

import { FRAG_HEADER, HASH, SIMPLEX, PALETTE } from './common.js';
import { FULLSCREEN_VERT } from './post.js';

export const BURST_VERT = FULLSCREEN_VERT;

export const BURST_FRAG = `${FRAG_HEADER}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uSpread;
uniform float uSpeed;
uniform float uHue;
uniform float uSaturation;
uniform float uGlow;
uniform float uSeed;

uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${HASH}
${SIMPLEX}
${PALETTE}

void main() {
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.2;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float t = uTime * (0.35 + uSpeed * 0.6);

  // Warp angular: los rayos se tuercen sin perder el centro.
  float warp = uSpread * 0.5 * snoise(vec3(p * 1.7, t * 0.15 + uSeed))
    + 0.12 * snoise(vec3(p * 4.0, t * 0.3));
  float a = ang + warp;

  // Rayos finos.
  float rayNoise = snoise(vec3(p * 3.5, t * 0.2 + uSeed));
  float rays = pow(0.5 + 0.5 * cos(a * 72.0 + rayNoise * 3.0 + uSeed), 9.0);
  rays *= smoothstep(0.02, 0.15, r) * smoothstep(1.15, 0.3, r);

  // Anillo de partículas.
  float ring = exp(-pow((r - 0.62) * 13.0, 2.0)) * (0.35 + 0.65 * rays);

  // Puntos: hash en coordenadas polares.
  float gridN = hash12(floor(vec2(a / 6.2831853 * 64.0, r * 34.0)) + floor(t * 1.7) * 3.1);
  float dots = step(0.94 - uDensity * 0.04, gridN)
    * smoothstep(0.06, 0.18, r) * smoothstep(1.05, 0.7, r);

  // Núcleo.
  float core = exp(-r * 10.0) * 1.3;

  float intensity = (rays * 0.65 + ring * 0.45 + dots * 0.8 + core) * uGlow;
  intensity *= 0.8 + (uAudioRms * 0.35 + uKick * 0.5) * uAudioAmount;

  vec3 base = fluidColor(fract(uHue + r * 0.12 + a * 0.015), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * ring * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity, 1.0);
}
`;
