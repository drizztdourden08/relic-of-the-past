/* @layer bridge-wasm @kind data */
const MIRROR_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform sampler2D u_heights;
const int FARTHEST = 120;
const float STRETCH = 2.06;

void main() {
  ivec2 at = ivec2(v_at);
  vec4 here = texelFetch(u_heights, at, 0);
  float far = 0.0, tall = 0.0;
  if (texelFetch(u_from, at, 0).r > 0.9) {
    for (int up = 1; up <= FARTHEST && far < 0.5; up += 1) {
      if (at.y - up < 0) break;
      float height = texelFetch(u_heights, ivec2(at.x, at.y - up), 0).r * 255.0;
      if (height > 0.5 && height * STRETCH + 0.5 >= float(up)) { far = float(up); tall = height; }
    }
  }
  o_color = vec4(far / 128.0, tall / 255.0, here.b, 1.0);
}
`;

export { MIRROR_FRAG };
