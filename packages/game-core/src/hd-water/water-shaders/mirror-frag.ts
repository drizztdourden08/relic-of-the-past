/* @layer bridge-wasm @kind data */
const MIRROR_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform sampler2D u_heights;
const int FARTHEST = 120;
const float STRETCH = 2.06;
const float LEAST_BANK = 14.0;

void main() {
  ivec2 at = ivec2(v_at);
  vec4 here = texelFetch(u_heights, at, 0);
  float far = 0.0, shore = 0.0;
  int bank = 0;
  if (texelFetch(u_from, at, 0).r > 0.9) {
    for (int up = 1; up <= FARTHEST && far < 0.5; up += 1) {
      if (at.y - up < 0) break;
      float height = texelFetch(u_heights, ivec2(at.x, at.y - up), 0).r * 255.0;
      if (height < 0.5) continue;
      if (bank == 0) bank = up;
      if (height * STRETCH + 0.5 < float(up)) continue;
      bool isStep = height * STRETCH - float(up) > 4.0 || (up - bank < 3 && height > 4.0);
      int turned = isStep ? bank * 2 : up;
      if (isStep && (float(bank) > height || at.y - turned < 0 || texelFetch(u_from, ivec2(at.x, at.y - turned), 0).r > 0.9)) continue;
      far = float(turned);
      shore = isStep || abs(height - LEAST_BANK) < 0.6 ? height : 0.0;
    }
  }
  o_color = vec4(far / 128.0, shore / 255.0, here.b, 1.0);
}
`;

export { MIRROR_FRAG };
