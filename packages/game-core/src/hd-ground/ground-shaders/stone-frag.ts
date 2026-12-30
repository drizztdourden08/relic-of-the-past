/* @layer bridge-wasm @kind data */
import { MOSS_TONE } from './moss-tone';
import { STONE_LEVEL } from './stone-level';
import { STRAND_TONE } from './strand-tone';
import { SURFACE_HEAD } from './surface-head';

const STONE_FRAG = `${SURFACE_HEAD}${STRAND_TONE}${MOSS_TONE}${STONE_LEVEL}
bool isWood(ivec2 at) {
  for (int col = -4; col <= 4; col += 2) {
    int role = roleAt(at + ivec2(col, 0));
    if (role == PLANK || role == GAP) return true;
  }
  return false;
}

bool isRimmed(ivec2 at) {
  for (int row = -1; row <= 1; row += 1) {
    for (int col = -1; col <= 1; col += 1) {
      int kind = kindAt(at + ivec2(col, row));
      if (isGreen(kind) || kind == TALL) return true;
    }
  }
  return false;
}

ivec2 besides(ivec2 at) {
  ivec2 found = ivec2(0);
  for (int row = -1; row <= 1; row += 1) {
    for (int col = -1; col <= 1; col += 1) {
      int role = roleAt(at + ivec2(col, row));
      if (role == JOINT && col * row == 0) found.x += 1;
      if (role == FACE) found.y += 1;
    }
  }
  return found;
}

int crumbTone(ivec2 world, float soil) {
  if (soil <= 0.02 || chance(ivec2(world.x / 2, world.y), 240) >= soil * (drift(world, 5.0, 241) * 1.5 - 0.15)) return -1;
  float turn = chance(world, 242);
  return turn < 0.5 ? D0 : turn < 0.8 ? D1 : DL;
}

int grownTone(ivec2 world, int role, vec4 close, bool isCalm) {
  int tone = crumbTone(world, close.g);
  if (tone < 0 && !isCalm) tone = wallTone(world, close.b);
  if (tone < 0 && role < PLANK && (close.r > 0.0 || drift(world, 13.0, 201) > 0.5)) tone = sproutTone(world);
  bool isLine = role == JOINT || (role == SMALL_JOINT && !isRimmed(toArea(world)));
  return tone < 0 && isLine ? jointMoss(world, close.r) : tone;
}

int stoneLevel(ivec2 world, int role, int stone, bool isCalm) {
  if (role == PLANK) return plankLevel(world, stone);
  if (role == GAP || role == SMALL_JOINT) return PLAIN;
  ivec2 beside = role == SLAB || role == SMALL ? ivec2(0) : besides(toArea(world));
  if (role == JOINT) return jointLevel(world, beside.y);
  if (role == FACE && beside.x > 0 && chance(world, 260) < 0.09) return DARK;
  int line = role == SMALL || isCalm ? 0 : hairline(world, stone == 0 ? 0.3 : 0.2, stone);
  return line > 0 ? line : faceLevel(world, stone, role == SMALL);
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  uvec4 own = surfaceAt(at);
  vec4 close = closeAt(at);
  int role = int(own.r), stone = int(own.b);
  bool isStone = role > 0 && role != SAND && role < WATERLINE, isCalm = role == SLAB && stone == CALM;
  if (!isStone && kindAt(at) != PAVED && (landAt(world) != DIRT || kindAt(at) != DIRT)) discard;
  int tone = close.r > 0.01 || close.g > 0.0 || !isStone ? strandTone(world, role >= SMALL && isStone ? 0.1 : isWood(at) ? 1.7 : 1.0) : -1;
  if (tone < 0 && !isStone) discard;
  if (tone < 0) tone = grownTone(world, role, close, isCalm);
  if (tone >= 0) putRaised(tone);
  else markPair(int(own.g), stoneLevel(world, role, stone, isCalm));
}
`;

export { STONE_FRAG };
