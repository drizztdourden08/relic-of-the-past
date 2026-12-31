/* @layer bridge-wasm @kind data */
import { WALL_HEAD } from './wall-head';

const BEND_FRAG = `${WALL_HEAD}
uniform sampler2D u_rock;

int rockAt(ivec2 at) { return isInside(at) ? byteOf(texelFetch(u_rock, at, 0).r) : 0; }
int calmAt(ivec2 at, int family) { int value = rockAt(at); return ((value >> 3) & 7) == family ? lowOf(value) : NO_LEVEL; }
bool isCoreAt(ivec2 at) { return (rockAt(at) & 64) != 0; }

int toCore(ivec2 at, int reach) {
  int far = 99;
  for (int row = -reach; row <= reach; row += 1)
    for (int col = -reach; col <= reach; col += 1) if (isCoreAt(at + ivec2(col, row))) far = min(far, max(abs(col), abs(row)));
  return far;
}

int edgeAt(ivec2 at, int family) {
  bool isCliff = family == CLIFF_FAMILY;
  if (isCliff && (calmAt(at, family) == 0 || isStill(roleAt(at)))) return 0;
  int far = 5;
  for (int row = -4; row <= 4; row += 1) {
    for (int col = -4; col <= 4; col += 1) {
      ivec2 there = at + ivec2(col, row);
      if (!isInside(there)) continue;
      int level = calmAt(there, family);
      if (level < 0 || (isCliff && (level == 0 || isStill(roleAt(there))))) far = min(far, max(abs(col), abs(row)));
    }
  }
  return isCliff ? far : min(far, max(1, toCore(at, 6) - 2));
}

bool hasBlackNear(ivec2 at, int family, int reach) {
  for (int row = -reach; row <= reach; row += 1)
    for (int col = -reach; col <= reach; col += 1) if (calmAt(at + ivec2(col, row), family) == 0) return true;
  return false;
}

int blacksRound(ivec2 at, int family) {
  int found = 0;
  for (int row = -4; row <= 4; row += 1)
    for (int col = -4; col <= 4; col += 1) if (rawAt(at + ivec2(col, row), family) == 0) found += 1;
  return found;
}

bool isDarkFace(ivec2 at) {
  for (int row = -2; row <= 2; row += 1) {
    for (int col = -3; col <= 3; col += 1) {
      int level = calmAt(at + ivec2(col, row), CLIFF_FAMILY);
      if (level < 0 || level > 1) return false;
    }
  }
  return true;
}

int roundOff(float value) { return int(floor(value + 0.5)); }

ivec2 bentFrom(ivec2 world, float share) {
  return ivec2(roundOff((drift(world, 37.0, 605) - 0.5) * 17.0 * share), roundOff((drift(world, 31.0, 606) - 0.5) * 9.0 * share));
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int role = roleAt(at), ink = inkAt(at), family = familyOf(role, ink), own = calmAt(at, family), code = codeAt(at);
  if (own < 0) { o_color = vec4(0.0); return; }
  bool isCliff = family == CLIFF_FAMILY, isOpen = levelOf(family, ink) == 0 && toCore(at, 3) <= 3;
  int edge = isOpen ? 0 : edgeAt(at, family), level = own;
  float reach = edge >= 5 ? 1.0 : float(edge - 1) / 4.0, warp = isCliff ? (isRound(role) ? 0.6 : 1.0) : family == WALL_FAMILY ? 0.52 : 0.5;
  if (family > WALL_FAMILY) world.x += 77;
  ivec2 from = at + (edge >= 2 ? bentFrom(world, reach * warp) : ivec2(0));
  int found = calmAt(from, family);
  if (edge >= 2 && found >= 0) {
    level = found == 0 && !(isCliff || hasBlackNear(at, family, family == WALL_FAMILY ? 4 : 5)) ? 1 : found;
    if (isCliff && found == 0 && own != 0) level = 1;
    code = codeAt(from);
  }
  if (isCliff && own <= 1 && !isOpen && isDarkFace(at)) {
    int dim = calmAt(at + ivec2(roundOff((drift(world, 23.0, 607) - 0.5) * 18.0), roundOff((drift(world, 13.0, 608) - 0.5) * 3.0)), family);
    if (dim == 0 || dim == 1) level = dim;
  }
  if (!isCliff && blacksRound(at, family) >= 14) level = own;
  if (role == CAVE_STILL) level = levelOf(family, ink);
  o_color = vec4(float(tucked(level, edge)) / 255.0, float(code) / 255.0, 0.0, 0.0);
}
`;

export { BEND_FRAG };
