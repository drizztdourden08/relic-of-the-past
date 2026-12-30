/* @layer bridge-wasm @kind data */
const CLASS_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform usampler2D u_words;
uniform usampler2D u_atlas;
uniform usampler2D u_kinds;
uniform usampler2D u_natures;
const uint WATER_ROW = 7u;
void main() {
  ivec2 at = ivec2(v_at);
  uint word = texelFetch(u_words, at / 8, 0).r;
  int tile = int(word & 1023u);
  ivec2 inside = at % 8;
  if ((word & 0x4000u) != 0u) inside.x = 7 - inside.x;
  if ((word & 0x8000u) != 0u) inside.y = 7 - inside.y;
  ivec2 cell = ivec2(tile % 32, tile / 32);
  uint pixel = texelFetch(u_atlas, cell * 8 + inside, 0).r;
  uint entry = pixel == 0u ? 0u : ((word >> 10u) & 7u) * 16u + pixel;
  uint found = texelFetch(u_kinds, ivec2(int(entry), 0), 0).r, kind = found & 7u;
  uint nature = texelFetch(u_natures, cell, 0).r;
  bool isLike = found > 7u || nature == 0u;
  bool isWhole = nature > 2u && entry / 16u == WATER_ROW;
  float fall = (nature == 2u && kind > 0u) || (nature == 3u && isWhole) ? 1.0 : 0.0;
  float water = isWhole ? 1.0 : (kind == 0u ? 0.0 : (isLike ? 0.5 : 1.0));
  o_color = vec4(water, kind == 4u && fall < 0.5 ? 1.0 : 0.0, kind == 1u ? 1.0 : 0.0, fall);
}
`;

export { CLASS_FRAG };
