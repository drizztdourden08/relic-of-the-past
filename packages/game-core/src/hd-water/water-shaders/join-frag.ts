/* @layer bridge-wasm @kind logic */
const JOIN_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
const ivec2 WAYS[8] = ivec2[8](
  ivec2(1, 0), ivec2(-1, 0), ivec2(0, 1), ivec2(0, -1), ivec2(1, 1), ivec2(-1, 1), ivec2(1, -1), ivec2(-1, -1)
);
const int REACH = 5;
void main() {
  ivec2 at = ivec2(v_at), last = textureSize(u_from, 0) - 1;
  vec4 here = texelFetch(u_from, at, 0);
  bool isJoined = here.r < 0.2 || here.r > 0.9;
  for (int way = 0; way < 8 && !isJoined; way += 1) {
    for (int far = 1; far <= REACH; far += 1) {
      float there = texelFetch(u_from, clamp(at + WAYS[way] * far, ivec2(0), last), 0).r;
      if (there < 0.2) break;
      if (there > 0.9) { isJoined = true; break; }
    }
  }
  o_color = vec4(isJoined && here.r > 0.2 ? 1.0 : here.r, here.gba);
}
`;

export { JOIN_FRAG };
