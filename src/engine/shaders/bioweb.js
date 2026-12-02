/**
 * Bioweb — red celular Voronoi con filamentos.
 *
 * Familia: Organic Structures.
 * Fullscreen shader con dos escalas de Voronoi animadas, máscara orgánica y
 * filamentos de alta frecuencia. El post Nocturne lo lleva a lila/blanco.
 */

import { FRAG_HEADER, HASH, SIMPLEX, PALETTE } from './common.js';
import { FULLSCREEN_VERT } from './post.js';

export const BIOWEB_VERT = FULLSCREEN_VERT;

export const BIOWEB_FRAG = `${FRAG_HEADER}
in vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScale;
uniform float uWarp;
uniform float uFilament;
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

vec2 hash22(vec2 p) {
  return vec2(hash12(p), hash12(p + 17.31));
}

// Distancia al borde de celda (F2 - F1). Cero sobre la arista.
float voronoiDist(vec2 p, float t, out float cellRand) {
  vec2 n = floor(p);
  vec2 f = fract(p);
  float f1 = 8.0;
  float f2 = 8.0;
  cellRand = 0.0;

  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = hash22(n + g);
      o = 0.15 + 0.7 * o;
      o += 0.055 * vec2(
        sin(t + o.x * 6.2831853),
        cos(t * 0.8 + o.y * 6.2831853)
      );
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1) {
        f2 = f1;
        f1 = d;
        cellRand = hash12(n + g + 3.7);
      } else if (d < f2) {
        f2 = d;
      }
    }
  }

  return sqrt(f2) - sqrt(f1);
}

void main() {
  float t = uTime * (0.2 + uSpeed * 0.5);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * uScale;

  // Domain warp: la red respira y se desplaza como tejido vivo.
  p += uWarp * vec2(
    snoise(vec3(p * 0.65, t * 0.12 + uSeed)),
    snoise(vec3(p * 0.65 + 13.1, t * 0.12))
  );
  p += 0.06 * vec2(
    snoise(vec3(p * 2.4 + uSeed, t * 0.4)),
    snoise(vec3(p * 2.4 + 7.7, t * 0.4))
  );

  float cellA = 0.0;
  float cellB = 0.0;
  float dA = voronoiDist(p, t, cellA);
  float dB = voronoiDist(p * 2.7 + 7.0, t * 1.35, cellB);

  float edge = 1.0 - smoothstep(0.0, 0.075, dA);
  float fineEdge = 1.0 - smoothstep(0.0, 0.12, dB);
  float web = max(edge, fineEdge * 0.55);
  float halo = exp(-dA * 16.0) * 0.22 + exp(-dB * 22.0) * 0.10;

  float mask = smoothstep(-0.35, 0.45, fbm3(vec3(p * 0.32, t * 0.06), 3));
  float grain = snoise(vec3(p * 14.0, t * 0.55 + uSeed)) * 0.5 + 0.5;
  float filaments = edge * smoothstep(0.55, 0.9, grain) * uFilament;

  float intensity = (web * 0.92 + halo + filaments * 0.7) * mask;
  float audioGlow = 1.0 + (uAudioRms * 0.35 + uKick * 0.6) * uAudioAmount;
  intensity *= audioGlow;

  vec3 base = fluidColor(fract(uHue + cellA * 0.12 + cellB * 0.05), uSaturation);
  vec3 color = mix(vec3(1.0), base, 0.4);
  color += vec3(0.03, 0.015, 0.06) * halo * (0.6 + uAudioHigh * uAudioAmount);

  outColor = vec4(color * intensity * uGlow, 1.0);
}
`;
