/* @layer bridge-wasm @kind data */
import { LIP_FIND } from './lip-find';
import { WALL_HEAD } from './wall-head';

const CALM_FRAG = `${WALL_HEAD}${LIP_FIND}
int calmLevel(ivec2 at, int family, int own, out bool isCore) {
  int seen[5] = int[5](0, 0, 0, 0, 0);
  bool isWhole = true;
  for (int row = -2; row <= 2; row += 1) {
    for (int col = -2; col <= 2; col += 1) {
      int level = rawAt(at + ivec2(col, row), family);
      if (level < 0) isWhole = false;
      else seen[level] += 1;
    }
  }
  isCore = seen[0] == 25;
  if (!isWhole || seen[own] > 4) return own;
  int best = own, most = 0;
  for (int level = 0; level < 5; level += 1) if (seen[level] > most) { most = seen[level]; best = level; }
  return most >= 14 && best > 0 ? best : own;
}

void main() {
  ivec2 at = ivec2(v_at);
  int ink = inkAt(at), family = familyOf(roleAt(at), ink), own = levelOf(family, ink);
  bool isCore = false, isLip = u_isRoom < 0.5 && ink == 0x27 && lipAt(at).x > 0;
  int level = own < 0 ? NO_LEVEL : calmLevel(at, family, own, isCore);
  o_color = vec4(float(tucked(level, family) + (isCore ? 64 : 0) + (isLip ? 128 : 0)) / 255.0, 0.0, 0.0, 0.0);
}
`;

export { CALM_FRAG };
