/* @layer bridge-wasm @kind constants */
const MAP_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uMap;
uniform vec2 uView, uMiddle;
uniform float uTall, uSize;
out vec4 colour;
void main() {
  vec2 away = vec2(gl_FragCoord.x - uView.x * 0.5, uView.y * 0.5 - gl_FragCoord.y);
  float step = uTall / uView.y;
  vec2 at = uMiddle + away * step;
  vec2 seam = floor(at + 0.5);
  vec2 crisp = step < 1.0 ? seam + clamp((at - seam) / step, -0.5, 0.5) : at;
  colour = vec4(texture(uMap, crisp / uSize).rgb, 1.0);
}`;

export { MAP_FRAGMENT };
