/* @layer bridge-wasm @kind data */
import { WALL_HEAD } from './wall-head';

const TONE_FRAG = `${WALL_HEAD}
uniform sampler2D u_rock;
const ivec2 WAYS[4] = ivec2[4](ivec2(1, 0), ivec2(0, 1), ivec2(1, 1), ivec2(1, -1));

int settledAt(ivec2 at) { return byteOf(texelFetch(u_rock, at, 0).b); }
int levelAt(ivec2 at, int family) { return isInside(at) && familyOf(roleAt(at), inkAt(at)) == family ? lowOf(settledAt(at)) : NO_LEVEL; }

float unrest(ivec2 at, ivec2 way, int family) {
  float sum = 0.0;
  for (int side = -4; side <= 4; side += 2) {
    ivec2 middle = at + ivec2(-way.y, way.x) * side;
    int own = levelAt(middle, family);
    if (own < 0) { sum += 3.0; continue; }
    for (int far = -5; far <= 5; far += 1) {
      int level = far == 0 ? own : levelAt(middle + way * far, family);
      sum += level < 0 ? 0.8 : abs(float(level - own));
    }
  }
  return sum;
}

ivec2 wayAt(ivec2 at, int family) {
  ivec2 best = WAYS[0];
  float least = 1e9;
  for (int turn = 0; turn < 4; turn += 1) {
    float sum = unrest(at, WAYS[turn], family);
    if (sum < least - 1e-4) { least = sum; best = WAYS[turn]; }
  }
  return best;
}

float stretchShade(ivec2 world, ivec2 way) {
  ivec2 along = ivec2(world.x * way.x + world.y * way.y, world.x * way.y - world.y * way.x);
  float rag = (drift(world, 3.0, 613) - 0.5) * 0.08, slow = drift(world, 47.0, 611) * 0.6 + drift(world, 19.0, 612) * 0.4;
  vec2 place = vec2(float(along.x), float(along.y) * 1.5);
  return driftAt(place, 17.0, 610) * 0.55 + slow * 0.45 + rag;
}

float roundTone(float own, int code) {
  int parts = max(code - 1, 0), shade = parts % 3, face = parts / 3;
  return own + (shade == 1 ? -0.5 : shade == 2 ? 0.5 : 0.0) - (face > 0 ? 0.5 : 0.0);
}

float graven(ivec2 at, ivec2 world, ivec2 way, vec2 tones, int edge) {
  float tone = tones.x, own = tones.y, many = drift(world, 23.0, 620);
  int up = levelAt(at - ivec2(0, 1), CLIFF_FAMILY), down = levelAt(at + ivec2(0, 1), CLIFF_FAMILY);
  if (own < 2.0) return tone;
  if (up >= 0 && float(up) < own && drift(world, 6.0, 618) > 0.42) tone = max(tone, own + 0.5);
  if (down >= 0 && float(down) < own && drift(world, 5.0, 619) > 0.55) tone = own - 0.5;
  int along = world.x * way.x + world.y * way.y, line = world.x * way.y - world.y * way.x;
  ivec2 cell = ivec2(int(floor(float(along) / 11.0)), line);
  int start = pick(cell, 615, 7), place = along - cell.x * 11;
  if (chance(cell, 617) < many * 0.2 && place >= start && place < start + 2 + pick(cell, 616, 4)) tone = own - 1.0;
  ivec2 field = cellOf(world, ivec2(9, 7)), off = world - field * ivec2(9, 7) - ivec2(pick(field, 621, 7), pick(field, 622, 5));
  if (edge < 3 || chance(field, 623) >= 0.34 * many + 0.04 || off.x < 0) return tone;
  if (off.y == 0 && off.x < 2) return min(own + 1.0, 4.0);
  return off.y == 1 && off.x < 3 ? own - 1.0 : tone;
}

bool isRim(ivec2 at, int family) {
  for (int turn = 0; turn < 4; turn += 1) {
    ivec2 there = at + (turn < 2 ? ivec2(turn * 2 - 1, 0) : ivec2(0, turn * 2 - 5));
    if (!isInside(there) || familyOf(roleAt(there), inkAt(there)) != family) return true;
  }
  return false;
}

float rimTone(ivec2 at, ivec2 world, float own, int family) {
  if (own <= 0.0 || isRim(at, family)) return own;
  float shade = drift(world, 14.0, 624) * 0.6 + drift(world, 5.0, 625) * 0.4;
  return shade > 0.6 ? own + 0.5 : shade < 0.36 && own > 1.0 ? own - 0.5 : own;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int role = roleAt(at), family = familyOf(role, inkAt(at)), value = settledAt(at), edge = value >> 3;
  if (family == 0) { o_color = vec4(0.0); return; }
  float own = float(lowOf(value)), tone = own, top = family > WALL_FAMILY ? 3.0 : 4.0;
  if (family > WALL_FAMILY) world.x += 77;
  bool isQuiet = family != CLIFF_FAMILY;
  if (isRound(role)) tone = edge >= 2 ? roundTone(own, byteOf(texelFetch(u_rock, at, 0).a)) : own;
  else if (edge < 2) tone = rimTone(at, world, own, family);
  else if (own > 0.0) {
    ivec2 way = wayAt(at, family);
    float shade = stretchShade(world, way);
    if (shade > (isQuiet ? 0.68 : 0.63)) tone += 0.5;
    else if (shade < (isQuiet ? 0.33 : 0.37) && own > 1.0) tone -= 0.5;
    if (!isQuiet) tone = graven(at, world, way, vec2(tone, own), edge);
  }
  bool mayJoin = edge >= 2 && !isRound(role);
  o_color = vec4(0.0, 0.0, float(1 + int(clamp(tone, 0.0, top) * 10.0 + 0.5) + (mayJoin ? 64 : 0)) / 255.0, 0.0);
}
`;

export { TONE_FRAG };
