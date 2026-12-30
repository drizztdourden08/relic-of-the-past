/* @layer bridge-wasm @kind logic */
const SPREAD_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform vec2 u_step;
const int REACH = 13;
void main() {
  ivec2 at = ivec2(v_at), way = ivec2(u_step), last = textureSize(u_from, 0) - 1;
  vec4 sum = vec4(0.0);
  float whole = 0.0;
  for (int away = -REACH; away <= REACH; away += 1) {
    float share = exp(-float(away * away) / 40.0);
    vec4 there = texelFetch(u_from, clamp(at + way * away, ivec2(0), last), 0);
    if (u_step.x > 0.5) there *= step(0.9, there.r);
    sum += share * there;
    whole += share;
  }
  o_color = sum / whole;
}
`;

export { SPREAD_FRAG };
