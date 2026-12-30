/* @layer bridge-wasm @kind logic */
const DISTANCE_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform vec2 u_step;
const int REACH = 24;
const float FAR = 24.0;
float across(ivec2 at) {
  float side = texelFetch(u_from, clamp(at, ivec2(0), textureSize(u_from, 0) - 1), 0).r;
  return u_step.x > 0.5 ? (side > 0.5 ? FAR : 0.0) : side * FAR;
}
void main() {
  ivec2 at = ivec2(v_at), way = ivec2(u_step);
  float nearest = FAR;
  for (int away = -REACH; away <= REACH; away += 1) {
    nearest = min(nearest, length(vec2(float(away), across(at + way * away))));
  }
  o_color = vec4(nearest / FAR, 0.0, 0.0, 1.0);
}
`;

export { DISTANCE_FRAG };
