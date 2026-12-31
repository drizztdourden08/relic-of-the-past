/* @layer bridge-wasm @kind data */
import { LAND_PAST } from '../../land-end/land-past';

const DUST_VERT = `#version 300 es
precision highp usampler2D;
in float a_seed;
uniform vec2 u_view;
uniform vec2 u_home;
uniform vec2 u_frame;
uniform vec2 u_size;
uniform vec2 u_drift;
uniform float u_time;
uniform float u_amount;
uniform float u_pixel;
uniform float u_goesOn;
uniform sampler2D u_light;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
out float v_bright;
${LAND_PAST}
float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float seenAt(vec2 frame) {
  vec3 near = vec3(0.0);
  for (int side = -1; side <= 1; side += 1) near = max(near, max(textureLod(u_picture, (frame + vec2(side, 0) * 3.0) / u_frame, 0.0).rgb, textureLod(u_picture, (frame + vec2(0, side) * 3.0) / u_frame, 0.0).rgb));
  return smoothstep(0.02, 0.09, max(near.r, max(near.g, near.b)));
}
float onGround(vec2 frame, float beyond) {
  uint layer = texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).r;
  vec2 sides = min(frame - u_drawn.xy, u_drawn.zw - frame);
  float inside = min(sides.x, sides.y);
  if (layer == 4u) return 0.0;
  if (u_goesOn > 0.5) return 1.0 - smoothstep(0.0, 46.0, isPast(frame) ? max(beyond, -inside) : 0.0);
  return layer == 5u ? 0.0 : smoothstep(1.2, 8.0, inside) * seenAt(frame);
}
void main() {
  float speed = 0.6 + hash(a_seed + 3.0);
  vec2 home = vec2(hash(a_seed), hash(a_seed + 9.0)) * 640.0;
  vec2 drift = u_drift * speed + vec2(sin(u_time * 0.7 + a_seed * 5.0), cos(u_time * 0.5 + a_seed * 3.0)) * 7.0;
  vec2 at = mod(home + drift - u_view - u_home, u_frame + 24.0) - 12.0;
  vec2 area = at + u_view, land = folded(area, u_size);
  float lit = distance(area, land) < 0.8 || isPast(at) ? texture(u_light, land / u_size).r : 0.0;
  v_bright = u_amount * lit * onGround(at, distance(area, land)) * (0.35 + 0.65 * pow(0.5 + 0.5 * sin(u_time * speed * 1.7 + a_seed * 11.0), 2.0));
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
