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
const uint FALL = 2u;
const uint JET = 3u;
const uint BASIN = 4u;
const float WALL_AGAIN = 0.3;

uint wordAt(ivec2 at) { return texelFetch(u_words, clamp(at / 8, ivec2(0), textureSize(u_words, 0) - 1), 0).r; }

ivec2 tileOf(uint word) { return ivec2(int(word & 31u), int((word & 1023u) / 32u)); }

uint entryAt(ivec2 at) {
  uint word = wordAt(at);
  ivec2 inside = at % 8;
  if ((word & 0x4000u) != 0u) inside.x = 7 - inside.x;
  if ((word & 0x8000u) != 0u) inside.y = 7 - inside.y;
  uint pixel = texelFetch(u_atlas, tileOf(word) * 8 + inside, 0).r;
  return pixel == 0u ? 0u : ((word >> 10u) & 7u) * 16u + pixel;
}

uint kindAt(ivec2 at) { return texelFetch(u_kinds, ivec2(int(entryAt(at)), 0), 0).r; }

void main() {
  ivec2 at = ivec2(v_at);
  uint found = kindAt(at), kind = found & 7u, nature = texelFetch(u_natures, tileOf(wordAt(at)), 0).r;
  bool isOwn = entryAt(at) / 16u == WATER_ROW;
  if (nature == BASIN && isOwn) {
    bool isOpen = (kindAt(ivec2(at.x, (at.y / 8 + 1) * 8 + 4)) & 7u) > 0u;
    o_color = isOpen ? vec4(1.0, 0.0, 0.0, 0.0) : vec4(0.0, 0.0, 0.0, WALL_AGAIN);
    return;
  }
  float fall = (nature == FALL && kind > 0u) || (nature == JET && isOwn) ? 1.0 : 0.0;
  bool isLike = found > 7u || nature == 0u;
  float water = fall > 0.5 ? 1.0 : (kind == 0u ? 0.0 : (isLike ? 0.5 : 1.0));
  o_color = vec4(water, kind == 4u && fall < 0.5 ? 1.0 : 0.0, kind == 1u ? 1.0 : 0.0, fall);
}
`;

export { CLASS_FRAG };
