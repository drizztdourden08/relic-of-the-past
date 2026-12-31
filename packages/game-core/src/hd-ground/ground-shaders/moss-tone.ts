/* @layer bridge-wasm @kind data */
const MOSS_TONE = `
bool isMossy(ivec2 world, float least) {
  vec4 close = closeAt(toArea(world));
  float damp = drift(world, 13.0, 201) * 0.5 + drift(world, 5.0, 202) * 0.22 + close.r * 0.62 + close.b * 0.1;
  ivec2 part = ivec2((world.x + pick(ivec2(world.y / 8, 5), 270, 7)) / 7, (world.y + pick(ivec2(world.x / 8, 9), 271, 7)) / 7);
  return damp + (chance(part, 272) - 0.62) * 0.34 > least && drift(world, 3.0, 273) > 0.36;
}

int wallTone(ivec2 world, float wall) {
  ivec2 part = ivec2((world.x + pick(ivec2(world.y / 6, 2), 246, 7)) / 7, world.y / 6);
  if (wall <= 0.0 || chance(part, 247) >= 0.42 || drift(world, 5.0, 243) * 0.7 + chance(world, 244) * 0.3 >= wall * 0.52) return -1;
  return chance(world, 245) < 0.4 ? G2 : G3;
}

int sproutTone(ivec2 world) {
  for (int row = 3; row >= 0; row -= 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 root = world + ivec2(col, row);
      if (roleAt(toArea(root)) != JOINT || chance(root, 252) > 0.2 || !isMossy(root, 0.67)) continue;
      float up = leaf(world, root, 2 + pick(root, 253, 3), 1, chance(root, 254) * 2.0 - 1.0).x;
      if (up >= 0.0) return up > 0.6 ? G2 : G3;
    }
  }
  return -1;
}

int jointMoss(ivec2 world, float grass) {
  if (!isMossy(world, grass > 0.04 ? 0.6 : 0.66)) return -1;
  float turn = chance(world, 256);
  return turn < 0.62 ? G1 : turn < 0.92 ? G2 : G3;
}
`;

export { MOSS_TONE };
