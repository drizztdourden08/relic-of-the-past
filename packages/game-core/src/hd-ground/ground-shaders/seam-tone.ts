/* @layer bridge-wasm @kind data */
const SEAM_TONE = `
int hangingTone(ivec2 world, ivec2 root, float many, float side) {
  int high = 1 + pick(root, 91, many > 0.5 ? 4 : 2), down = world.y - root.y;
  if (down < 0 || down >= high || world.x != root.x + (down > 1 ? int(side) : 0)) return -1;
  return down == high - 1 ? G2 : G3;
}

int standingTone(ivec2 world, ivec2 root, float many, float side) {
  float up = leaf(world, root, 2 + pick(root, 92, many > 0.5 ? 4 : 2), 1, side * 1.2 + chance(root, 93) * 1.4 - 0.7).x;
  if (up < 0.0) return -1;
  if (chance(root, 97) < 0.2) return up > 0.5 ? G0 : G1;
  return up > 0.65 ? G2 : G3;
}

int seamTone(ivec2 world) {
  for (int row = 4; row >= -3; row -= 1) {
    for (int col = -2; col <= 2; col += 1) {
      ivec2 root = world + ivec2(col, row);
      if (chance(root, 90) > 0.5 || !isGreen(landAt(root)) || fieldAt(root).r < 0.22) continue;
      bool isHanging = isSoil(landAt(root + ivec2(0, 1))) || isSoil(landAt(root + ivec2(0, 2)));
      float side = isSoil(landAt(root + ivec2(2, 0))) ? 1.0 : isSoil(landAt(root - ivec2(2, 0))) ? -1.0 : 0.0;
      float many = drift(root, 6.0, 94);
      int tone = isHanging ? hangingTone(world, root, many, side) : row < 0 ? -1 : standingTone(world, root, many, side);
      if (tone >= 0) return tone;
    }
  }
  return -1;
}
`;

export { SEAM_TONE };
