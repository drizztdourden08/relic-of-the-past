/* @layer bridge-wasm @kind data */
const HEIGHT_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform usampler2D u_words;
uniform usampler2D u_atlas;
uniform usampler2D u_solid;
uniform usampler2D u_given;
uniform float u_isGiven;
const int TALLEST = 36;
const int LOW_BANK = 5;

uint entryAt(ivec2 at) {
  uint word = texelFetch(u_words, at / 8, 0).r;
  int tile = int(word & 1023u);
  ivec2 inside = at % 8;
  if ((word & 0x4000u) != 0u) inside.x = 7 - inside.x;
  if ((word & 0x8000u) != 0u) inside.y = 7 - inside.y;
  uint pixel = texelFetch(u_atlas, ivec2(tile % 32, tile / 32) * 8 + inside, 0).r;
  return pixel == 0u ? 0u : ((word >> 10u) & 7u) * 16u + pixel;
}

void main() {
  ivec2 at = ivec2(v_at);
  int bottom = textureSize(u_from, 0).y - 1, tall = 0;
  bool isStanding = true, meetsWater = false;
  for (int down = 0; down < TALLEST; down += 1) {
    ivec2 there = ivec2(at.x, at.y + down);
    if (there.y > bottom) break;
    if (texelFetch(u_from, there, 0).r > 0.9) { meetsWater = true; break; }
    if (texelFetch(u_solid, there / 8, 0).r == 0u) isStanding = false;
    if (!isStanding && down >= LOW_BANK) break;
    tall = down + 1;
  }
  bool isLowBank = meetsWater && tall <= LOW_BANK;
  float height = isStanding || isLowBank ? float(tall) : 0.0;
  if (u_isGiven > 0.5) height = max(float(texelFetch(u_given, at, 0).r), height);
  if (texelFetch(u_from, at, 0).r > 0.9) height = 0.0;
  o_color = vec4(height / 255.0, 0.0, float(entryAt(at)) / 255.0, 1.0);
}
`;

export { HEIGHT_FRAG };
