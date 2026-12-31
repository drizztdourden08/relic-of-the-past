/* @layer bridge-wasm @kind data */
const FOOT_TONE = `
const int EARTH_LOW = 16;
const int EARTH_MIDDLE = 17;
const int DUST = 18;
const int NIGHT = 19;
const int PEBBLE = 20;

bool isEarth(ivec2 at, int row) { int ink = inkAt(at); return isInside(at) && ink >= row * 16 + 10 && ink <= row * 16 + 12; }
bool isFoot(ivec2 at, int row) { return isInside(at) && familyOf(roleAt(at), inkAt(at)) == row; }
float climbAt(ivec2 world) { return drift(world, 6.0, 640) * 0.65 + drift(world, 2.6, 641) * 0.35; }

int footTone(ivec2 at, ivec2 world, int row) {
  int near = 9, tone = toneAt(at);
  for (int down = -5; down <= 5; down += 1)
    for (int col = -5; col <= 5; col += 1) if (isEarth(at + ivec2(col, down), row)) near = min(near, max(abs(col), abs(down)));
  float climbs = climbAt(world);
  if (near <= 1 && climbs > 0.5) return rawAt(at, row) == 0 ? EARTH_LOW : DUST;
  if (near <= 2 && climbs > 0.63) return tone < 10 ? EARTH_LOW : DUST;
  return near <= 4 && climbs > 0.72 && tone >= 10 ? DUST : (tone + 1) / 2;
}

int pebbleAt(ivec2 world) {
  ivec2 field = cellOf(world, ivec2(11, 8)), off = world - field * ivec2(11, 8) - ivec2(pick(field, 650, 7), pick(field, 651, 5));
  int wide = 2 + pick(field, 652, 3);
  if (chance(field, 653) > 0.5 || off.x < 0 || off.x > wide || off.y < 0 || off.y > 2) return -1;
  if (off.y == 2) return NIGHT;
  if (off.x == wide) return -1;
  return off.y == 1 ? PEBBLE : off.x > 0 || wide < 3 ? PEBBLE + 1 : -1;
}

int earthTone(ivec2 at, ivec2 world, int row) {
  float near = 9.0, climbs = climbAt(world);
  for (int down = -5; down <= 5; down += 1)
    for (int col = -5; col <= 5; col += 1) if (isFoot(at + ivec2(col, down), row)) near = min(near, length(vec2(col, down)));
  if (near >= 6.0) return -1;
  int pebble = near >= 1.5 && near < 5.5 ? pebbleAt(world) : -1;
  if (pebble >= 0) return pebble;
  if (near < 1.2 && climbs < 0.5) return NIGHT;
  if (near < 0.6 + (1.0 - climbs) * 3.4) return EARTH_LOW;
  return near < 4.4 ? EARTH_MIDDLE : -1;
}
`;

export { FOOT_TONE };
