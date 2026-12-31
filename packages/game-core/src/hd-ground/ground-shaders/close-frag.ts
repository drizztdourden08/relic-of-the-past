/* @layer bridge-wasm @kind data */
import { GROWTH_HEAD } from './growth-head';

const CLOSE_FRAG = `${GROWTH_HEAD}
bool grows(int kind) { return isGreen(kind) || kind == TALL || kind == BROW; }

void main() {
  ivec2 at = ivec2(v_at);
  float grass = 0.0, sand = 0.0, all = 0.0, soil = 0.0, near = 0.0, wall = 0.0;
  for (int row = -6; row <= 6; row += 1) {
    for (int col = -6; col <= 6; col += 1) {
      float reach = float(col * col + row * row);
      if (reach > 40.0) continue;
      ivec2 there = at + ivec2(col, row) * 2;
      int kind = kindAt(there);
      float share = exp(-reach / 14.0);
      all += share;
      grass += grows(kind) ? share : 0.0;
      sand += surfaceAt(there).r == 6u ? share : 0.0;
      if (reach >= 10.0) continue;
      near += 1.0;
      soil += isSoil(kind) ? 1.0 : 0.0;
    }
  }
  for (int up = 3; up >= 1; up -= 1) if (stands(kindAt(at - ivec2(0, up)))) wall = 1.0 - float(up - 1) * 0.3;
  o_color = vec4(grass / all, soil / near, wall, sand / all);
}
`;

export { CLOSE_FRAG };
