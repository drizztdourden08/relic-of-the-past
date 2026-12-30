/* @layer bridge-wasm @kind data */
import { SHADER_HEAD } from './shader-head';

const SORT_FRAG = `${SHADER_HEAD}
uniform usampler2D u_kinds;
int rawAt(ivec2 at) { return int(texelFetch(u_kinds, inside(at), 0).r); }

int countAround(ivec2 at, int reach, bool isForSoil) {
  int found = 0;
  for (int row = -4; row <= 4; row += 1) {
    for (int col = -4; col <= 4; col += 1) {
      if (max(abs(row), abs(col)) > reach) continue;
      ivec2 there = at + ivec2(col, row);
      if (any(notEqual(there, inside(there)))) continue;
      int kind = rawAt(there);
      found += (isForSoil ? isSoil(kind) : kind == EDGE) ? 1 : 0;
    }
  }
  return found;
}

void main() {
  ivec2 at = ivec2(v_at);
  int kind = rawAt(at);
  if (kind == EDGE) kind = countAround(at, 4, true) > 0 ? RIM : countAround(at, 3, false) >= 26 ? BROW : DETAIL;
  o_color = vec4(float(kind) / 255.0, 0.0, 0.0, 1.0);
}
`;

export { SORT_FRAG };
