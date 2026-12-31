/* @layer bridge-wasm @kind data */
import { STONE_LEVEL } from './stone-level';
import { SURFACE_HEAD } from './surface-head';

const FLOOR_FRAG = `${SURFACE_HEAD}${STONE_LEVEL}
const int FLOOR_TILE = 10;
const int BOARD = 12;
const int BOARD_LINE = 13;

int wallNear(ivec2 at) {
  for (int far = 1; far <= 6; far += 1) {
    if (stands(kindAt(at + ivec2(0, far))) || stands(kindAt(at - ivec2(0, far))) || stands(kindAt(at + ivec2(far, 0))) || stands(kindAt(at - ivec2(far, 0)))) return far;
  }
  return 9;
}

int boardLevel(ivec2 world, float board, bool isLine) {
  ivec2 fibre = ivec2((world.x + pick(ivec2(world.y, 1), 506, 9)) / 9, world.y);
  if (isLine) return PLAIN;
  if (chance(fibre, 507) < 0.12 || board < 0.24) return DIM;
  return board > 0.8 ? LIGHT : PLAIN;
}

int tileLevel(ivec2 world, bool isBase) {
  float own = chance(cellOf(world, ivec2(16)), 508), worn = drift(world, 33.0, 502) * 0.55 + drift(world, 9.0, 503) * 0.27 + drift(world, 3.0, 504) * 0.18;
  if (!isBase && worn > 0.6 && (worn > 0.7 || chance(world, 509) < 0.5)) return DUSTY;
  return own < 0.2 ? DIM : own > 0.82 ? LIGHT : PLAIN;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  uvec4 own = surfaceAt(at);
  int role = int(own.r);
  if (role != FLOOR_TILE && role != BOARD && role != BOARD_LINE) discard;
  float grain = chance(world, 501);
  bool isDusty = float(wallNear(at)) < drift(world, 6.0, 505) * 5.0;
  int level = role == FLOOR_TILE ? tileLevel(world, own.b == 1u) : boardLevel(world, float(own.b) / 255.0, role == BOARD_LINE);
  if (isDusty) level = DIM;
  if (grain > 0.995 && role == FLOOR_TILE) level = LIGHT;
  if (grain < 0.006) level = DARK;
  markPair(int(own.g), level);
}
`;

export { FLOOR_FRAG };
