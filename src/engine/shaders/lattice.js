/**
 * Line Lattice — líneas finas aditivas.
 *
 * Cada segmento se dibuja como un quad instanciado expandido en el vertex
 * shader. El fragment usa un núcleo nítido más un halo gaussiano para que el
 * bloom del post convierta las líneas en filamentos luminosos.
 */

import { VERT_HEADER, FRAG_HEADER, PALETTE } from './common.js';

export const LATTICE_VERT = `${VERT_HEADER}
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aStart;
layout(location = 2) in vec2 aEnd;
layout(location = 3) in float aParam;
layout(location = 4) in float aOrder;

uniform vec2 uResolution;
uniform float uAspect;
uniform float uRotation;
uniform float uScale;
uniform float uLineWidth;
uniform float uLayerTwist;

out float vDist;
out float vHalfWidth;
out float vParam;
out float vOrder;
out float vRand;

void main() {
  float angle = uRotation + uLayerTwist * (aParam - 0.5);
  float cs = cos(angle);
  float sn = sin(angle);
  mat2 rot = mat2(cs, -sn, sn, cs);

  // Corrección de aspecto: el mandala queda circular en cualquier viewport.
  vec2 worldA = rot * aStart * uScale;
  vec2 worldB = rot * aEnd * uScale;
  worldA.x /= uAspect;
  worldB.x /= uAspect;

  vec2 p0 = worldA * uResolution * 0.5;
  vec2 p1 = worldB * uResolution * 0.5;

  vec2 delta = p1 - p0;
  float len = length(delta);
  vec2 dir = len > 0.0001 ? delta / len : vec2(1.0, 0.0);
  vec2 nrm = vec2(-dir.y, dir.x);

  // El quad se ensancha ~2px de más para antialias analítico, y se extiende
  // un poco en los extremos para que los segmentos se toquen en los nudos.
  float halfWidth = max(0.5, uLineWidth * 0.5);
  float pad = halfWidth + 2.0;
  vec2 px = mix(p0, p1, aCorner.y)
    + dir * (aCorner.y * 2.0 - 1.0) * 0.9
    + nrm * (aCorner.x * pad);
  vec2 clip = px / max(vec2(1.0), uResolution * 0.5);

  gl_Position = vec4(clip, 0.0, 1.0);
  vDist = aCorner.x * pad;
  vHalfWidth = halfWidth;
  vParam = aParam;
  vOrder = aOrder;
  vRand = fract(sin(aOrder * 127.1 + aParam * 311.7) * 43758.5453);
}
`;

export const LATTICE_FRAG = `${FRAG_HEADER}
in float vDist;
in float vHalfWidth;
in float vParam;
in float vOrder;
in float vRand;

uniform float uTime;
uniform float uDensity;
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
  // Densidad: descarta sólo conexiones y radios decorativos; la silueta
  // (círculo exterior y anillos) se mantiene completa.
  if (vParam > 0.45 && vRand > uDensity) discard;

  float dist = abs(vDist);

  // Núcleo con antialias analítico + halo suave; el bloom cierra el glow.
  float core = 1.0 - smoothstep(vHalfWidth - 0.9, vHalfWidth + 0.9, dist);
  float outside = max(0.0, dist - vHalfWidth);
  float halo = exp(-outside * 0.85) * 0.22;

  // Trazo progresivo al entrar la escena. El orden se comprime para que
  // uReveal=1 deje visible hasta la última línea.
  float drawOn = vOrder * 0.82;
  float reveal = smoothstep(drawOn - 0.04, drawOn + 0.03, uReveal);

  float tremor = 0.86 + 0.14 * sin(uTime * 1.7 + vOrder * 31.0 + vParam * 9.0);
  float audioGlow = 1.0 + (uAudioRms * 0.55 + uKick * 0.25) * uAudioAmount;

  vec3 base = hsv2rgb(vec3(fract(uHue + vParam * 0.05), uSaturation * 0.72, 1.0));
  vec3 color = mix(vec3(1.0), base, 0.58);
  color += vec3(0.06, 0.03, 0.10) * halo * (0.6 + uAudioHigh * uAudioAmount);

  float intensity = (core * 1.08 + halo) * reveal * tremor * uIntensity * audioGlow;
  outColor = vec4(color * intensity, 1.0);
}
`;
