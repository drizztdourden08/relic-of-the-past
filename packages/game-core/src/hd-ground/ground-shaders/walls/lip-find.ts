/* @layer bridge-wasm @kind data */
const LIP_FIND = `
int groundOf(int ink) { return ink == 0x25 || ink == 0x26 ? 1 : ink == 0x35 || ink == 0x36 ? 2 : 0; }
bool isRockAt(ivec2 at) {
  int ink = inkAt(at), role = roleAt(at);
  return isInside(at) && ink >= 0x22 && ink <= 0x24 && role >= ROCK && role <= ROUND_DARK;
}

ivec2 groundAlong(ivec2 at, ivec2 way) {
  for (int far = 1; far <= 8; far += 1) {
    ivec2 there = at - way * far;
    int ink = isInside(there) ? inkAt(there) : 0;
    if (groundOf(ink) > 0) return ivec2(far, groundOf(ink));
    if (ink != 0x27) break;
  }
  return ivec2(0);
}

int rockAlong(ivec2 at, ivec2 way) {
  for (int far = 1; far <= 8; far += 1) {
    ivec2 there = at + way * far;
    if (isRockAt(there)) return far;
    if (!isInside(there) || inkAt(there) != 0x27) break;
  }
  return 0;
}

ivec2 lipAt(ivec2 at) {
  ivec2 best = ivec2(0);
  int least = 12;
  if (inkAt(at) != 0x27) return best;
  for (int turn = 0; turn < 5; turn += 1) {
    ivec2 way = turn == 0 ? ivec2(0, 1) : turn == 1 ? ivec2(1, 1) : turn == 2 ? ivec2(-1, 1) : turn == 3 ? ivec2(1, 0) : ivec2(-1, 0), ground = groundAlong(at, way);
    if (ground.x == 0) continue;
    int down = rockAlong(at, way);
    if (down == 0 || ground.x + down >= least) continue;
    least = ground.x + down;
    best = ground;
  }
  return best;
}
`;

export { LIP_FIND };
