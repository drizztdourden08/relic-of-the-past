/* @layer bridge-wasm @kind data */
import { WALL_HEAD } from './wall-head';

const SETTLE_FRAG = `${WALL_HEAD}
uniform sampler2D u_bent;

int bentAt(ivec2 at) { return byteOf(texelFetch(u_bent, at, 0).r); }
bool isLone(ivec2 at, int family) {
  int near = 0;
  if (at != clamp(at, ivec2(1), ivec2(u_size) - 2)) return false;
  for (int row = -1; row <= 1; row += 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 there = at + ivec2(col, row);
      if (familyOf(roleAt(there), inkAt(there)) == family && lowOf(bentAt(there)) == 0) near += 1;
    }
  }
  return near <= 4;
}

void main() {
  ivec2 at = ivec2(v_at);
  int role = roleAt(at), ink = inkAt(at), family = familyOf(role, ink), value = bentAt(at);
  bool isNewBlack = family >= WALL_FAMILY && lowOf(value) == 0 && levelOf(family, ink) != 0 && role != CAVE_STILL;
  if (isNewBlack && isLone(at, family)) value += 1;
  o_color = vec4(0.0, 0.0, float(value) / 255.0, texelFetch(u_bent, at, 0).g);
}
`;

export { SETTLE_FRAG };
