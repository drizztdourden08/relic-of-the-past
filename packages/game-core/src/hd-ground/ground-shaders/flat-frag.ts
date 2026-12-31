/* @layer bridge-wasm @kind data */
import { DIRT_TONE } from './dirt-tone';
import { GROWTH_HEAD } from './growth-head';
import { SEAM_TONE } from './seam-tone';
import { STUB_TONE } from './stub-tone';

const FLAT_FRAG = `${GROWTH_HEAD}${DIRT_TONE}${SEAM_TONE}${STUB_TONE}
int placeTone(ivec2 world) {
  float slow = slowAt(world);
  return landAt(world) == BROW ? (slow > 0.52 ? B0 : B1) : toneOf(slow);
}

int meadowTone(ivec2 world) {
  const ivec2 ROOM = ivec2(4, 3);
  ivec2 here = cellOf(world, ROOM);
  for (int row = 2; row >= 0; row -= 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 cell = here + ivec2(col, row), root = cell * ROOM + ivec2(pick(cell, 40, 4), pick(cell, 41, 3));
      if (leaf(world, root, 4 + pick(cell, 42, 3), 3, chance(cell, 43) * 4.0 - 2.0).x >= 0.0) return placeTone(root);
    }
  }
  return placeTone(world);
}

int crumbTone(ivec2 world) {
  const ivec2 ROOM = ivec2(8, 6);
  ivec2 cell = cellOf(world, ROOM), corner = cell * ROOM + ivec2(1 + pick(cell, 110, 6), 1 + pick(cell, 111, 4)), at = world - corner;
  float soil = fieldAt(corner).r;
  if (soil <= 0.003 || soil >= 0.3 || chance(cell, 112) >= 0.4 || at.y != 0 || at.x < 0 || at.x > pick(cell, 113, 2)) return -1;
  return at.x == 0 ? D1 : D2;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int kind = landAt(world);
  vec4 field = fieldAt(world);
  o_color = vec4(0.0, 0.0, 0.0, kind == DETAIL ? 0.5 : 1.0);
  if (field.a > 0.0 || isBare(kind) || kind == SHADE) return;
  bool isDrift = isSandy(world);
  int tone = field.r > 0.02 && field.r < 0.98 && !isDrift ? seamTone(world) : -1;
  if (tone >= 0) { put(tone); return; }
  if (kind == LEDGE) return;
  if (kind == DIRT) {
    ivec2 above = world - ivec2(0, 1);
    put(isSoil(landAt(above)) || isBare(kindAt(at - ivec2(0, 1))) ? dirtTone(world) : D3);
    return;
  }
  if (!isDrift && isRimAt(world, field.r)) { put(isRimAt(world, field.r - 0.06) ? G3 : G2); return; }
  if (kind == STUB) {
    tone = strewnTone(world);
    if (tone < 0) tone = stubbleTone(world);
    if (tone < 0) put(stubGround(world));
    else putRaised(tone);
    return;
  }
  if (kind != BROW) tone = crumbTone(world);
  if (tone >= 0) { putRaised(tone); return; }
  put(meadowTone(world));
}
`;

export { FLAT_FRAG };
