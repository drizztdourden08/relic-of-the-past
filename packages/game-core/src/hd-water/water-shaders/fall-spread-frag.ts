/* @layer bridge-wasm @kind data */
const FALL_SPREAD_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
const int SIDE = 24;
const float REACH = 44.0;
void main() {
  ivec2 at = ivec2(v_at), last = textureSize(u_from, 0) - 1;
  vec4 here = texelFetch(u_from, at, 0);
  if (here.r > 0.0) { o_color = here; return; }
  float near = REACH;
  for (int side = -SIDE; side <= SIDE; side += 1) {
    vec4 there = texelFetch(u_from, ivec2(clamp(at.x + side, 0, last.x), at.y), 0);
    if (there.r > 0.0 || there.b <= 0.0) continue;
    near = min(near, length(vec2(float(side), there.b * 255.0 * 0.9)));
  }
  o_color = vec4(0.0, here.g, 1.0 - near / REACH, here.a);
}
`;

export { FALL_SPREAD_FRAG };
