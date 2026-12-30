/* @layer bridge-wasm @kind logic */
const DISTANCE_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform vec2 u_step;
const int REACH = 24;
const float FAR = 24.0;
vec2 across(ivec2 at) {
  vec2 there = texelFetch(u_from, clamp(at, ivec2(0), textureSize(u_from, 0) - 1), 0).rg;
  if (u_step.x < 0.5) return there * FAR;
  return there.r > 0.9 ? vec2(FAR, 0.0) : vec2(0.0, FAR);
}
void main() {
  ivec2 at = ivec2(v_at), way = ivec2(u_step);
  vec2 nearest = vec2(FAR);
  for (int away = -REACH; away <= REACH; away += 1) {
    vec2 there = across(at + way * away);
    nearest = min(nearest, sqrt(float(away * away) + there * there));
  }
  o_color = vec4(nearest / FAR, 0.0, 1.0);
}
`;

export { DISTANCE_FRAG };
