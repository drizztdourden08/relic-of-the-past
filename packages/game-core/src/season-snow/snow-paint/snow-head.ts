/* @layer bridge-wasm @kind data */
const SNOW_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
precision highp sampler2D;

uint mixBits(uint value) {
  value ^= value >> 16; value *= 0x7feb352du;
  value ^= value >> 15; value *= 0x846ca68bu;
  return value ^ (value >> 16);
}
float chance(ivec2 at, int turn) {
  uint first = mixBits(uint(at.y) * 0x85ebca77u + uint(turn) * 0xc2b2ae3du);
  return float(mixBits(uint(at.x) * 0x9e3779b1u ^ first) >> 8) / 16777216.0;
}
float drift(vec2 at, float size, int turn) {
  vec2 place = at / size, part = fract(place);
  ivec2 cell = ivec2(floor(place));
  part = part * part * (3.0 - 2.0 * part);
  float upper = mix(chance(cell, turn), chance(cell + ivec2(1, 0), turn), part.x);
  float lower = mix(chance(cell + ivec2(0, 1), turn), chance(cell + 1, turn), part.x);
  return mix(upper, lower, part.y);
}
`;

export { SNOW_HEAD };
