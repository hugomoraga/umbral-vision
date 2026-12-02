/**
 * Lightning — ramas fractales con glow.
 *
 * Misma técnica de líneas instanciadas que Line Lattice, pero con grosor por
 * profundidad, jitter coherente en el vertex shader y un pulso de energía que
 * recorre las ramas. El post Nocturne lo tiñe de lila/blanco.
 */

import { VERT_HEADER, FRAG_HEADER, SIMPLEX, PALETTE } from './common.js';

export const LIGHTNING_VERT = `${VERT_HEADER}
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aStart;
layout(location = 2) in vec2 aEnd;
layout(location = 3) in float aParam;
layout(location = 4) in float aOrder;

uniform vec2 uResolution;
uniform float uRotation;
uniform float uScale;
uniform float uLineWidth;
uniform float uCrackle;
uniform float uTime;

out float vDist;
out float vHalfWidth;
out float vParam;
out float vOrder;

${SIMPLEX}

vec2 crackle(vec2 p) {
  return vec2(
    snoise(vec3(p * 3.1, uTime * 1.15)),
    snoise(vec3(p * 3.1 + 31.7, uTime * 1.15))
  );
}

void main() {
  float cs = cos(uRotation);
  float sn = sin(uRotation);
  mat2 rot = mat2(cs, -sn, sn, cs);

  // El jitter depende de la posición: los extremos compartidos se mueven
  // igual y las ramas siguen conectadas.
  // Un rayo no necesita círculos perfectos: sin corrección de aspecto llena
  // el cuadro ancho en lugar de dejar márgenes laterales.
  vec2 worldA = rot * (aStart + crackle(aStart) * uCrackle) * uScale;
  vec2 worldB = rot * (aEnd + crackle(aEnd) * uCrackle) * uScale;

  vec2 p0 = worldA * uResolution * 0.5;
  vec2 p1 = worldB * uResolution * 0.5;

  vec2 delta = p1 - p0;
  float len = length(delta);
  vec2 dir = len > 0.0001 ? delta / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  float trunk = mix(1.0, 0.3, aParam);
  float halfWidth = max(0.45, uLineWidth * 0.5 * trunk);
  float pad = halfWidth + 2.0;
  vec2 px = mix(p0, p1, aCorner.y)
    + dir * (aCorner.y * 2.0 - 1.0) * 0.9
    + nrm * (aCorner.x * pad);

  gl_Position = vec4(px / max(vec2(1.0), uResolution * 0.5), 0.0, 1.0);
  vDist = aCorner.x * pad;
  vHalfWidth = halfWidth;
  vParam = aParam;
  vOrder = aOrder;
}
`;

export const LIGHTNING_FRAG = `${FRAG_HEADER}
in float vDist;
in float vHalfWidth;
in float vParam;
in float vOrder;

uniform float uTime;
uniform float uReveal;
uniform float uIntensity;
uniform float uHue;
uniform float uSaturation;
uniform float uAudioHigh;
uniform float uAudioRms;
uniform float uKick;
uniform float uAudioAmount;

out vec4 outColor;

${PALETTE}

void main() {
  float dist = abs(vDist);
  float core = 1.0 - smoothstep(vHalfWidth - 0.9, vHalfWidth + 0.9, dist);
  float outside = max(0.0, dist - vHalfWidth);
  float halo = exp(-outside * 0.75) * 0.3;

  float reveal = smoothstep(vOrder * 0.9 - 0.04, vOrder * 0.9 + 0.02, uReveal);

  // Pulso de energía que viaja desde el tronco hacia las puntas.
  float pulsePhase = fract(uTime * 0.33);
  float pulse = exp(-pow((vOrder - pulsePhase) * 5.2, 2.0));

  float flicker = 0.82 + 0.18 * sin(uTime * 16.0 + vOrder * 47.0 + vParam * 11.0);
  float audioGlow = 1.0 + (uAudioRms * 0.5 + uKick * 0.35) * uAudioAmount;

  vec3 base = hsv2rgb(vec3(fract(uHue + vParam * 0.09), uSaturation * 0.55, 1.0));
  vec3 color = mix(vec3(1.0), base, 0.42);
  color += vec3(0.05, 0.02, 0.10) * halo * (0.6 + uAudioHigh * uAudioAmount);

  float intensity = (core * 1.15 + halo) * reveal * flicker
    * (1.0 + pulse * 1.5) * uIntensity * audioGlow;
  outColor = vec4(color * intensity, 1.0);
}
`;
