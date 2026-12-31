/* @layer bridge-wasm @kind data */
import { DICE } from '../dice';
import { SHADER_HEAD } from '../shader-head';

const WALL_HEAD = `${SHADER_HEAD}${DICE}
uniform usampler2D u_surface;
uniform usampler2D u_entries;
uniform float u_isRoom;
const int ROCK = 16;
const int ROCK_STILL = 17;
const int ROUND_LIT = 18;
const int ROUND_DARK = 19;
const int CAVE = 20;
const int CAVE_STILL = 21;
const int RUNG = 22;
const int BLOCK = 24;
const int CLIFF_FAMILY = 1;
const int WALL_FAMILY = 2;
const int NO_LEVEL = -1;

int byteOf(float part) { return int(part * 255.0 + 0.5); }
int inkAt(ivec2 at) { return int(texelFetch(u_entries, inside(at), 0).r); }
int roleAt(ivec2 at) { return int(texelFetch(u_surface, inside(at), 0).r); }
int codeAt(ivec2 at) { return int(texelFetch(u_surface, inside(at), 0).b); }
bool isInside(ivec2 at) { return at == inside(at); }
bool isStill(int role) { return role == ROCK_STILL || role == CAVE_STILL; }
bool isRound(int role) { return role == ROUND_LIT || role == ROUND_DARK; }

int familyOf(int role, int ink) {
  if (role >= ROCK && role <= ROUND_DARK) return CLIFF_FAMILY;
  if (role != CAVE && role != CAVE_STILL) return 0;
  return ink / 16;
}

int footLevel(int step) { return step == 9 ? 0 : step == 13 ? 1 : step == 15 ? 2 : 3; }
int levelOf(int family, int ink) {
  if (family == 0) return NO_LEVEL;
  if (family == CLIFF_FAMILY) return ink == 0x27 ? 4 : ink - 0x21;
  return family == WALL_FAMILY ? ink - 0x29 : footLevel(ink & 15);
}

int rawAt(ivec2 at, int family) {
  int ink = inkAt(at);
  return isInside(at) && familyOf(roleAt(at), ink) == family ? levelOf(family, ink) : NO_LEVEL;
}

int tucked(int level, int upper) { return level + 1 + upper * 8; }
int lowOf(int value) { return (value & 7) - 1; }
`;

export { WALL_HEAD };
