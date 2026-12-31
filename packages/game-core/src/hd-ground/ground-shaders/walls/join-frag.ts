/* @layer bridge-wasm @kind logic */
import { WALL_HEAD } from './wall-head';

const joinFrag = (isSecond: boolean): string => `${WALL_HEAD}
uniform sampler2D ${isSecond ? 'u_rock' : 'u_bent'};

int valueAt(ivec2 at) { return byteOf(texelFetch(${isSecond ? 'u_rock, at, 0).g' : 'u_bent, at, 0).b'}); }
int toneAt(ivec2 at, int family) {
  return isInside(at) && familyOf(roleAt(at), inkAt(at)) == family ? (valueAt(at) & 63) - 1 : NO_LEVEL;
}

int joined(ivec2 at, int family, int own) {
  int near[8], same = 0, best = own, most = 0;
  for (int turn = 0; turn < 8; turn += 1) {
    int side = turn < 4 ? turn : turn - 4;
    ivec2 step = turn < 4 ? (side < 2 ? ivec2(side * 2 - 1, 0) : ivec2(0, side * 2 - 5)) : ivec2((side & 1) * 2 - 1, (side >> 1) * 2 - 1);
    near[turn] = toneAt(at + step, family);
    if (turn >= 4) continue;
    if (near[turn] < 0) return own;
    if (abs(near[turn] - own) < 3) same += 1;
  }
  if (same > ${isSecond ? 0 : 1}) return own;
  for (int turn = 0; turn < 8; turn += 1) {
    int times = 0;
    if (near[turn] < 0) continue;
    for (int other = 0; other < 8; other += 1) if (near[other] == near[turn]) times += 1;
    if (times > most) { most = times; best = near[turn]; }
  }
  return most >= 3 ? best : own;
}

void main() {
  ivec2 at = ivec2(v_at);
  int value = valueAt(at), family = familyOf(roleAt(at), inkAt(at));
  if (value >= 64) value = 65 + joined(at, family, (value & 63) - 1);
  o_color = vec4(0.0, ${isSecond ? '0.0, 0.0, float(value) / 255.0' : 'float(value) / 255.0, 0.0, 0.0'});
}
`;

export { joinFrag };
