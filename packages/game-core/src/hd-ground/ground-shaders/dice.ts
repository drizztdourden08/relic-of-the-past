/* @layer bridge-wasm @kind data */
const DICE = `
uint stirred(uint seed) {
  seed ^= seed >> 16;
  seed *= 0x7feb352du;
  seed ^= seed >> 15;
  seed *= 0x846ca68bu;
  return seed ^ (seed >> 16);
}

uint diceAt(ivec2 at, int turn) {
  return stirred(uint(at.x) * 0x9e3779b1u ^ stirred(uint(at.y) * 0x85ebca77u + uint(turn) * 0xc2b2ae3du));
}

float chance(ivec2 at, int turn) { return float(diceAt(at, turn) >> 8) / 16777216.0; }
int pick(ivec2 at, int turn, int count) { return int((diceAt(at, turn) >> 4) % uint(count)); }

float driftAt(vec2 at, float size, int turn) {
  vec2 place = at / size;
  ivec2 cell = ivec2(floor(place));
  vec2 part = fract(place);
  part = part * part * (3.0 - 2.0 * part);
  float upper = mix(chance(cell, turn), chance(cell + ivec2(1, 0), turn), part.x);
  float lower = mix(chance(cell + ivec2(0, 1), turn), chance(cell + 1, turn), part.x);
  return mix(upper, lower, part.y);
}
float drift(ivec2 at, float size, int turn) { return driftAt(vec2(at), size, turn); }

ivec2 cellOf(ivec2 at, ivec2 size) { return ivec2(floor(vec2(at) / vec2(size))); }
`;

export { DICE };
