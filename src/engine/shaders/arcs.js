/**
 * Arcs — arcos espirales concéntricos.
 *
 * Familia: Kinetic Geometry.
 * Fullscreen shader de anillos finos cortados en arcos por una fase espiral.
 * Dos escalas + núcleo, pensado para el grade Nocturne.
 */

import { FRAG_HEADER, HASH, SIMPLEX, PALETTE } from './common.js';
import { FULLSCREEN_VERT } from './post.js';

export const ARCS_VERT = FULLSCREEN_VERT;

export const ARCS_FRAG = `${FRAG_HEADER}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uDensity;
uniform float uTwist;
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
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 2.0;
  float r = length(p);
  float a = atan(p.y, p.x);
  float t = uTime * (0.3 + uSpeed * 0.5);

  float f = snoise(vec3(p * 1.2, t * 0.08 + uSeed));

  // Anillos cortados por una fase que gira con el radio: arcos espirales.
  float rings = pow(0.5 + 0.5 * sin(r * 34.0 - t * 0.8 + f * 3.0), 16.0);
  float phase = a * 4.0 + r * (4.0 + uTwist * 3.0) - t * 0.7 + uSeed;
  float arcs = rings * smoothstep(0.45, 0.65, 0.5 + 0.5 * sin(phase));

  // Segunda escala, más fina y tenue.
  float rings2 = pow(0.5 + 0.5 * sin(r * 58.0 + t * 0.5 + f * 2.0), 20.0);
  float phase2 = a * 7.0 - r * (9.0 + uTwist * 4.0) + t * 0.9;
  float arcs2 = rings2 * smoothstep(0.55, 0.8, 0.5 + 0.5 * sin(phase2)) * 0.55;

  float core = exp(-r * 10.0) * 0.9;
  float mask = smoothstep(1.5, 0.35, r) * smoothstep(0.04, 0.18, r);
  float intensity = (arcs + arcs2 + core) * mask * uGlow;
  intensity *= 0.85 + (uAudioRms * 0.35 + uKick * 0.45) * uAudioAmount;

  vec3 base = fluidColor(fract(uHue + r * 0.1 + a * 0.02), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * arcs2 * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity * (0.65 + uDensity * 0.5), 1.0);
}
`;
