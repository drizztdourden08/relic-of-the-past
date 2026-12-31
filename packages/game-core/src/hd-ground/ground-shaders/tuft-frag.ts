/* @layer bridge-wasm @kind logic */
import { GROWTH_HEAD } from './growth-head';
import { LIVING_GROWTH, STILL_GROWTH } from './sway';

const tuftFrag = (isLiving: boolean): string => `${GROWTH_HEAD}${isLiving ? LIVING_GROWTH : STILL_GROWTH}
int strandTone(ivec2 world, ivec2 cell, ivec2 root, int count, int tone) {
  const int ACROSS[5] = int[5](0, -2, 2, -4, 4);
  float bow = chance(cell, 50) * 1.6 - 0.8 + swayAt(root, cell, 0.4).x;
  for (int strand = 0; strand < 5; strand += 1) {
    if (strand >= count) break;
    int side = ACROSS[strand], high = strand >= 3 ? 2 : 3;
    if (strand == 0) high = 4 + pick(cell, 51, 2) + (count > 4 ? 1 : 0);
    float lean = float(side) * 0.6 + bow, up = leaf(world, root + ivec2(side, strand == 0 ? 0 : -pick(cell, 52 + strand, 2)), high, 1, lean).x;
    if (up >= 0.0) return up > 0.7 ? tone - 1 : tone;
    if (strand < 2 && leaf(world, root + ivec2(side + 1, 0), high - 2, 1, lean).x >= 0.0) return tone;
  }
  return -1;
}

void main() {
  const ivec2 ROOM = ivec2(9, 7);
  ivec2 world = areaPlace() + ivec2(u_home), here = cellOf(world, ROOM);
  vec4 field = fieldAt(world);
  if (field.a > 0.0 || isSandy(world) || !isGreen(landAt(world)) || landAt(world) == STUB || isRimAt(world, field.r)) discard;
  for (int row = 1; row >= 0; row -= 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 cell = here + ivec2(col, row), root = cell * ROOM + ivec2(pick(cell, 44, 8), pick(cell, 45, 6));
      if (!isGreen(landAt(root)) || landAt(root) == STUB || stands(landAt(root + ivec2(0, 1)))) continue;
      float many = drift(root, 30.0, 46) * 0.65 + drift(root, 11.0, 47) * 0.35;
      if (chance(cell, 48) > smoothstep(0.47, 0.72, many) * 0.75 + 0.04) continue;
      int tone = strandTone(world, cell, root, 2 + pick(cell, 49, 3) + (many > 0.66 ? 1 : 0), toneOf(slowAt(root)) == G1 ? G3 : G2);
      if (tone >= 0) { grow(tone, 0); return; }
    }
  }
  discard;
}
`;

export { tuftFrag };
