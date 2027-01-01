/* @layer bridge-wasm @kind data */
import { GROWTH_HEAD } from './growth-head';

const FOOT_FRAG = `${GROWTH_HEAD}
bool hasGrassBelow(ivec2 root) {
  // Crown outlines share the shade ink used on the ground beneath trees.
  for (int down = 1; down <= 4; down += 1) {
    int kind = landAt(root + ivec2(0, down));
    if (kind != SHADE) return isGreen(kind);
  }
  return false;
}

int footAbove(ivec2 at) {
  for (int up = 1; up <= 4; up += 1) {
    int kind = kindAt(at - ivec2(0, up));
    if (stands(kind)) return footUnder(at + ivec2(u_home) - ivec2(0, up)) >= 0 ? up : 0;
    if (up < 3 && kind != GRASS && kind != SHADE) return 0;
  }
  return 0;
}

bool isLeafy(ivec2 at, int foot) {
  return kindAt(at - ivec2(0, foot)) == BUSH || kindAt(at - ivec2(0, foot + 1)) == BUSH || kindAt(at - ivec2(0, foot + 2)) == BUSH;
}

int beforeTone(ivec2 world, ivec2 root, ivec2 cell, int foot) {
  bool isBush = isLeafy(toArea(root), foot);
  float many = drift(root, 11.0, 100), lean = chance(cell, 103) * 3.0 - 1.5;
  if ((isBush && foot > 2) || chance(cell, 101) > (isBush ? 0.2 : many * 0.7 + 0.32)) return -1;
  int high = isBush ? foot + pick(cell, 102, 2) : foot + 1 + pick(cell, 102, 3) + (many > 0.6 ? 1 : 0);
  float up = leaf(world, root, high, 1, lean).x;
  if (up >= 0.0 && meadowAt(ivec2(v_at)) == DRY) return up > 0.6 ? G1 : up > 0.3 ? G2 : G3;
  if (up >= 0.0) return up > 0.75 ? LITE : up > 0.3 ? G0 : G2;
  return high > 3 && leaf(world, root + ivec2(1, 0), high - 2, 1, lean).x >= 0.0 ? G2 : -1;
}

int besideTone(ivec2 world, ivec2 root, ivec2 cell) {
  ivec2 at = toArea(root);
  bool isLeft = kindAt(at - ivec2(2, 1)) == THING, isRight = kindAt(at + ivec2(2, -1)) == THING;
  if (isLeft == isRight || chance(cell, 105) > 0.25 + drift(root, 11.0, 100)) return -1;
  int side = isLeft ? -1 : 1;
  if (stands(kindAt(at + ivec2(side * 2, 3))) || stands(kindAt(at + ivec2(side * 4, 6))) || stands(kindAt(at + ivec2(side * 8, 6)))) return -1;
  int high = 3 + pick(cell, 106, 4);
  float up = leaf(world, root, high, 1, float(side) * -1.6).x;
  if (up >= 0.0) return up > 0.7 ? LITE : up > 0.3 ? G1 : G3;
  return leaf(world, root - ivec2(side, 0), high - 2, 1, float(side) * -2.0).x >= 0.0 ? G2 : -1;
}

void main() {
  ivec2 world = ivec2(v_at) + ivec2(u_home);
  bool isOnThing = stands(kindAt(ivec2(v_at)));
  if (fieldAt(world).a > 0.0) discard;
  for (int row = 7; row >= 0; row -= 1) {
    for (int col = -2; col <= 2; col += 1) {
      ivec2 root = world + ivec2(col, row), cell = ivec2(int(floor(float(root.x) / 3.0)), root.y / 5);
      if (root.x != cell.x * 3 + pick(cell, 104, 3) || !mayCover(world, root)) continue;
      int kind = landAt(root);
      if ((!isGreen(kind) && !(kind == SHADE && hasGrassBelow(root))) || fieldAt(root).a > 0.0 || (meadowAt(toArea(root)) == DRY && chance(cell, 107) < 0.5)) continue;
      int foot = footAbove(toArea(root)), tone = foot > 0 ? beforeTone(world, root, cell, foot) : isOnThing ? -1 : besideTone(world, root, cell);
      if (tone >= 0) { putRaised(tone); return; }
    }
  }
  discard;
}
`;

export { FOOT_FRAG };
