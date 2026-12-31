/* @layer bridge-wasm @kind data */
const LIP_TONE = `
const int LIP_FIRST = 41;
const int GROWN = 44;
const int LIP_END = 56;

bool isLipAt(ivec2 at) { return isInside(at) && (byteOf(texelFetch(u_rock, at, 0).r) & 128) != 0; }

float reachAt(ivec2 world) {
  float blade = chance(ivec2(world.x, world.y >> 2), 671) < 0.3 ? float(1 + pick(ivec2(world.x, world.y >> 2), 672, 2)) : 0.0;
  return 0.7 + driftAt(vec2(float(world.x) + float(world.y) * 0.6, float(world.y) * 0.3), 5.0, 670) * 2.2 + drift(world, 2.3, 673) * 0.9 + blade;
}

int grownTone(int ground, bool isEdge) { return GROWN + (ground - 1) * 2 + (isEdge ? 1 : 0); }

int lipTone(ivec2 at, ivec2 world) {
  ivec2 lip = lipAt(at);
  int reach = int(floor(reachAt(world) + 0.5));
  if (lip.x <= reach) return grownTone(lip.y, lip.x == reach);
  return lip.x == reach + 1 ? LIP_FIRST : drift(world, 4.0, 675) > 0.6 ? LIP_FIRST + 2 : LIP_FIRST + 1;
}

int endTone(ivec2 at, ivec2 world) {
  int near = 0;
  for (int far = 4; far >= 1; far -= 1) if (isLipAt(at + ivec2(far, 0)) || isLipAt(at - ivec2(far, 0))) near = far;
  if (near == 0) return -1;
  for (int down = 1; down <= 5; down += 1) {
    int ink = inkAt(at + ivec2(0, down));
    if (isRockInk(ink)) return near == 1 ? LIP_END : chance(world, 676) < 0.25 ? 30 : 20;
    if (ink != 0x27) break;
  }
  return -1;
}

int rungTone(ivec2 at, ivec2 world) {
  int down = at.y & 7, ground = groundAlong(ivec2(at.x, at.y - down), ivec2(0, 1)).y;
  ivec2 head = ivec2(world.x, world.y - down);
  int reach = min(2, int(floor(reachAt(head) * 0.75 + 0.5)) - 1);
  bool isRung = false;
  if (down >= reach || ground == 0) return -1;
  for (int far = 1; far <= 32 && !isRung; far += 1) isRung = isLipAt(ivec2(at.x + far, at.y - down)) || isLipAt(ivec2(at.x - far, at.y - down));
  return isRung ? grownTone(ground, down == reach - 1) : -1;
}
`;

export { LIP_TONE };
