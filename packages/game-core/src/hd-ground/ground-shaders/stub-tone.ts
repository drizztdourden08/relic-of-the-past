/* @layer bridge-wasm @kind data */
const STUB_TONE = `
int stubbleTone(ivec2 world) {
  const ivec2 ROOM = ivec2(3, 3);
  ivec2 here = cellOf(world, ROOM);
  for (int row = 1; row >= 0; row -= 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 cell = here + ivec2(col, row), root = cell * ROOM + ivec2(pick(cell, 140, 3), pick(cell, 141, 2) + (cell.x & 1));
      if (landAt(root) != STUB || chance(cell, 142) < 0.16) continue;
      int up = root.y - world.y, high = 2 + pick(cell, 143, 2), across = world.x - root.x;
      if (up < 0 || up >= high || across != 0) continue;
      return up == high - 1 ? (chance(cell, 144) < 0.55 ? LITE : TH) : up == 0 ? T3 : T0;
    }
  }
  return -1;
}

int strewnTone(ivec2 world) {
  const ivec2 ROOM = ivec2(7, 5);
  ivec2 cell = cellOf(world, ROOM), at = world - cell * ROOM - ivec2(1 + pick(cell, 145, 2), 1 + pick(cell, 146, 3));
  if (chance(cell, 147) > 0.26 || at.x < 0 || at.x > 2 + pick(cell, 148, 2)) return -1;
  int rise = chance(cell, 149) < 0.5 ? at.x / 2 : -at.x / 2;
  return at.y == rise ? LITE : at.y == rise + 1 ? T3 : -1;
}

int stubGround(ivec2 world) { return drift(world, 7.0, 150) > 0.55 ? G1 : G2; }
`;

export { STUB_TONE };
