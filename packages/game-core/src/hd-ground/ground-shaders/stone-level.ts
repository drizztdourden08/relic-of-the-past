/* @layer bridge-wasm @kind data */
const STONE_LEVEL = `
const int PLAIN = 0;
const int LIGHT = 1;
const int DIM = 2;
const int DARK = 3;
const int LINE = 4;
const int DUSTY = 5;
const int DEEP = 6;
const int CALM = 255;

int hairline(ivec2 world, float often, int stone) {
  const ivec2 ROOM = ivec2(29, 21);
  ivec2 cell = cellOf(world, ROOM), start = cell * ROOM + ivec2(3 + pick(cell, 230, 14), 4 + pick(cell, 231, 12));
  int wide = 4 + pick(cell, 233, 5), across = world.x - start.x, row = start.y;
  if (chance(cell, 232) > often || across < 0 || across >= wide || int(surfaceAt(toArea(start + ivec2(wide / 2, 0))).b) != stone) return 0;
  for (int part = 1; part < 9; part += 1) if (part <= across && chance(cell + ivec2(part, 0), 234) < 0.45) row += chance(cell, 235) < 0.5 ? 1 : -1;
  if (world.y == row) return LINE;
  return world.y == row + 1 && across > 0 && across < wide - 1 ? LIGHT : 0;
}

int ownLevel(ivec2 world, int stone) {
  float own = float(stone) / 255.0;
  if (stone != 0 && stone != CALM) return own < 0.2 ? DIM : own > 0.82 ? LIGHT : PLAIN;
  float worn = drift(world, 17.0, 267) * 0.55 + drift(world, 6.0, 268) * 0.27 + drift(world, 2.5, 269) * 0.18;
  return worn > 0.69 ? LIGHT : worn < 0.31 ? DIM : PLAIN;
}

int faceLevel(ivec2 world, int stone, bool isSmall) {
  int level = ownLevel(world, stone);
  float slow = drift(world, 31.0, 261) * 0.5 + drift(world, 9.0, 262) * 0.27 + drift(world, 3.0, 266) * 0.23;
  if (isSmall) return level != PLAIN ? level : slow > 0.62 ? LIGHT : slow < 0.36 ? DIM : PLAIN;
  float spot = drift(world, 5.5, 263) * 0.75 + drift(world, 2.0, 264) * 0.25, grain = chance(world, 265);
  if (spot > 0.86 || grain < 0.008) return DARK;
  return grain > 0.993 ? LIGHT : spot > 0.8 ? DIM : level;
}

int plankLevel(ivec2 world, int stone) {
  int shifted = world.y + pick(ivec2(world.x, 3), 250, 11), up = shifted % 11;
  float own = float(stone) / 255.0, grain = chance(ivec2(world.x, shifted / 11), 251);
  if (grain < 0.16 && up > 1) return DIM;
  if (grain < 0.22 && up < 6) return DARK;
  return own < 0.25 ? DIM : own > 0.8 ? LIGHT : PLAIN;
}

int jointLevel(ivec2 world, int faces) {
  if (faces >= 5 && chance(world, 257) < 0.5) return DUSTY;
  float dust = drift(world, 17.0, 258) * 0.7 + drift(world, 4.0, 259) * 0.3;
  return dust > 0.6 ? DUSTY : dust < 0.3 ? DEEP : PLAIN;
}
`;

export { STONE_LEVEL };
