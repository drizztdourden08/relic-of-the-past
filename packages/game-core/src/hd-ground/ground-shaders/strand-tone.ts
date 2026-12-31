/* @layer bridge-wasm @kind data */
const STRAND_TONE = `
int soilStrand(ivec2 world, ivec2 root, float many, float share, float side) {
  bool isNear = isPaved(root - ivec2(0, 1)) || isPaved(root - ivec2(0, 2)) || isPaved(root - ivec2(0, 3)) || side != 0.0;
  float strong = max(share, 1.0);
  if (!isNear || many < 0.52 / strong || chance(root, 212) > 0.42 * strong || world.y > root.y) return -1;
  float up = leaf(world, root, 3 + pick(root, 213, 4), 1, chance(root, 214) * 3.0 - 1.5).x;
  return up < 0.0 ? -1 : up > 0.7 ? G0 : up > 0.35 ? G2 : G3;
}

int grassStrand(ivec2 world, ivec2 root, float many, float share, float side) {
  bool isUp = isPaved(root - ivec2(0, 1)), isDown = isPaved(root + ivec2(0, 1));
  if (isDown && !isUp) {
    int high = 1 + pick(root, 216, many > 0.5 ? 3 : 2), down = world.y - root.y;
    if (chance(root, 215) > many * 0.9 * share || down <= 0 || down > high || world.x != root.x) return -1;
    return down == high ? G2 : G3;
  }
  if (world.y > root.y || (!isUp && side == 0.0) || chance(root, 217) > (many * 1.15 + 0.05) * share) return -1;
  float lean = isUp ? chance(root, 219) * 2.6 - 1.3 : side * (1.6 + chance(root, 219) * 1.6);
  float up = leaf(world, root, 2 + pick(root, 218, many > 0.5 ? 4 : 2), 1, lean).x;
  if (up <= 0.0) return -1;
  return up <= 0.7 ? G3 : chance(root, 220) < 0.4 ? G0 : G2;
}

int strandTone(ivec2 world, float share) {
  for (int row = 5; row >= -2; row -= 1) {
    for (int col = -3; col <= 3; col += 1) {
      ivec2 root = world + ivec2(col, row);
      int kind = landAt(root);
      bool isGrown = isGreen(kind) || kind == TALL || kind == BROW;
      if (!isGrown && kind != DIRT) continue;
      float many = drift(root, 9.0, 210) * 0.6 + drift(root, 4.0, 211) * 0.4;
      float side = isPaved(root + ivec2(1, 0)) ? 1.0 : isPaved(root - ivec2(1, 0)) ? -1.0 : 0.0;
      int tone = isGrown ? grassStrand(world, root, many, share, side) : soilStrand(world, root, many, share, side);
      if (tone >= 0) return tone;
    }
  }
  return -1;
}
`;

export { STRAND_TONE };
