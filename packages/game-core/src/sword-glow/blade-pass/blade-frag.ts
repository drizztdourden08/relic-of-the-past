/* @layer bridge-wasm @kind data */
const BLADE_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_patch;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec2 u_corner;
uniform vec2 u_frame;
uniform vec4 u_axis;
uniform vec3 u_edge;
uniform vec3 u_shine;
uniform float u_side;
uniform float u_time;
uniform float u_power;
uniform float u_calm;

void main() {
  vec2 inside = v_at - u_corner;
  if (any(lessThan(inside, vec2(0.0))) || any(greaterThanEqual(inside, vec2(u_side)))) discard;
  uint kind = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  if (kind == 4u || kind == 5u) discard;
  float blade = texelFetch(u_patch, ivec2(inside), 0).r;
  float near = texture(u_patch, inside / u_side).g;
  vec2 way = u_axis.zw - u_axis.xy;
  float along = clamp(dot(v_at - u_axis.xy, way) / max(dot(way, way), 1.0), 0.0, 1.0);
  float run = fract(u_time * 0.9) * 1.8 - 0.4;
  float gleam = (1.0 - u_calm) * smoothstep(0.22, 0.0, abs(along - run));
  float breath = 0.93 + 0.07 * sin(u_time * 5.0) * (1.0 - u_calm);
  float halo = near * near * mix(0.55, 1.0, along) * (1.0 - blade);
  vec3 art = texture(u_picture, v_at / u_frame).rgb;
  vec3 sum = u_edge * halo * 0.62 * breath;
  sum += blade * (u_edge * 0.42 * breath + u_shine * (0.16 + 0.5 * gleam));
  o_color = vec4(min(sum * u_power * (1.0 - 0.5 * art * (1.0 - blade)), vec3(0.85)), 0.0);
}
`;

export { BLADE_FRAG };
