/* @layer bridge-wasm @kind data */
import { GLOW_PX } from './petal-glow.constants';

const PETAL_GLOW_VERT = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
layout(location = 0) in vec4 a_petal;
uniform vec2 u_frame;
uniform float u_zoom;
uniform float u_seconds;
uniform float u_night;
uniform usampler2D u_mask;
flat out vec3 v_light;
const vec3 LIGHTS[3] = vec3[3](vec3(0.69, 0.55, 1.0), vec3(1.0, 0.51, 0.84), vec3(0.51, 0.92, 0.84));
const uint OVERLAY = 3u;

void main() {
  ivec2 at = clamp(ivec2(a_petal.xy), ivec2(0), textureSize(u_mask, 0) - 1);
  bool isCovered = texelFetch(u_mask, at, 0).r > OVERLAY;
  v_light = LIGHTS[int(a_petal.z)] * u_night * (0.55 + 0.45 * sin(u_seconds * 1.43 + a_petal.w * 2.4));
  vec2 middle = a_petal.xy / u_frame * 2.0 - 1.0;
  gl_Position = isCovered ? vec4(9.0) : vec4(middle.x, -middle.y, 0.0, 1.0);
  gl_PointSize = ${GLOW_PX * 2}.0 * u_zoom;
}
`;

export { PETAL_GLOW_VERT };
