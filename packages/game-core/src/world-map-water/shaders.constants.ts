/* @layer bridge-wasm @kind constants */
const WATER_VERTEX = `#version 300 es
void main() {
  gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0);
}`;

const WATER_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uLevels;
uniform vec2 uView, uMiddle;
uniform float uTall, uStrength;
uniform vec3 uDeep, uLight;
out vec4 colour;
float levelOf(ivec2 at) {
  return texelFetch(uLevels, clamp(at, ivec2(0), textureSize(uLevels, 0) - 1), 0).r * 255.0;
}
vec4 toneOf(ivec2 at) {
  float level = levelOf(at);
  return level < 0.5 ? vec4(0.0) : vec4(mix(uDeep, uLight, (level - 1.0) / 254.0), 1.0);
}
void main() {
  vec2 away = vec2(gl_FragCoord.x - uView.x * 0.5, uView.y * 0.5 - gl_FragCoord.y);
  float step = uTall / uView.y;
  vec2 at = uMiddle + away * step;
  if (levelOf(ivec2(floor(at))) < 0.5) discard;
  vec2 seam = floor(at + 0.5);
  vec2 crisp = (step < 1.0 ? seam + clamp((at - seam) / step, -0.5, 0.5) : at) - 0.5;
  ivec2 first = ivec2(floor(crisp));
  vec2 part = crisp - floor(crisp);
  vec4 above = mix(toneOf(first), toneOf(first + ivec2(1, 0)), part.x);
  vec4 below = mix(toneOf(first + ivec2(0, 1)), toneOf(first + ivec2(1, 1)), part.x);
  colour = mix(above, below, part.y) * uStrength;
}`;

export { WATER_FRAGMENT, WATER_VERTEX };
