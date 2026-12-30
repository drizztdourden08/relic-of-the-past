/* @layer bridge-wasm @kind data */
import { LAND_PAST } from '../../land-end/land-past';

const DUST_VERT = `#version 300 es
in float a_seed;
uniform vec2 u_view;
uniform vec2 u_home;
uniform vec2 u_frame;
uniform vec2 u_size;
uniform float u_time;
uniform float u_amount;
uniform float u_pixel;
uniform sampler2D u_light;
out float v_bright;
${LAND_PAST}
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
void main() {
  float speed = 0.6 + hash(a_seed + 3.0);
  vec2 home = vec2(hash(a_seed), hash(a_seed + 9.0)) * 640.0;
  vec2 drift = vec2(u_time * 5.0 * speed, u_time * 1.6 * speed) + vec2(sin(u_time * 0.7 + a_seed * 5.0), cos(u_time * 0.5 + a_seed * 3.0)) * 7.0;
  vec2 at = mod(home + drift - u_view - u_home, u_frame + 24.0) - 12.0;
  vec2 area = at + u_view, land = folded(area, u_size);
  float lit = distance(area, land) < 0.8 || isPast(at) ? texture(u_light, land / u_size).r : 0.0;
  v_bright = u_amount * lit * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * speed * 1.7 + a_seed * 11.0), 2.0));
  gl_Position = vec4(at / u_frame * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
  gl_PointSize = u_pixel * (hash(a_seed + 5.0) > 0.72 ? 2.4 : 1.4);
}
`;

const DUST_FRAG = `#version 300 es
precision highp float;
in float v_bright;
out vec4 o_color;
uniform vec3 u_color;
void main() {
  float away = length(gl_PointCoord - 0.5) * 2.0;
  o_color = vec4(u_color * v_bright * smoothstep(1.0, 0.1, away), 0.0);
}
`;

export { DUST_FRAG, DUST_VERT };
