/* @layer bridge-wasm @kind data */
import { SURFACE_HEAD } from './surface-head';

const SHORE_FRAG = `${SURFACE_HEAD}
const int ROOT = 7;

int reedTone(ivec2 world) {
  for (int row = 1; row <= 7; row += 1) {
    for (int col = -2; col <= 2; col += 1) {
      ivec2 root = world + ivec2(col, row);
      if (roleAt(toArea(root)) != WATERLINE) continue;
      float many = drift(root, 19.0, 401) * 0.7 + drift(root, 6.0, 402) * 0.3;
      if (many < 0.51 || chance(root, 403) > 0.55) continue;
      float up = leaf(world, root - ivec2(0, 1), 2 + pick(root, 404, many > 0.66 ? 5 : 3), 1, chance(root, 405) * 3.0 - 1.5).x;
      if (up >= 0.0) return up > 0.7 ? G2 : up > 0.3 ? G3 : ROOT;
    }
  }
  return -1;
}

int pebbleTone(ivec2 world) {
  for (int row = 1; row <= 2; row += 1) {
    for (int across = 3; across >= 0; across -= 1) {
      ivec2 start = world + ivec2(-across, row);
      if (roleAt(toArea(start)) != WATERLINE || start.x % 13 != pick(ivec2(start.x / 13, 7), 406, 13) || drift(start, 23.0, 407) < 0.5) continue;
      int wide = 2 + pick(start, 408, 2);
      if (across >= wide || (row == 2 && wide > 2 && (across == 0 || across == wide - 1))) continue;
      return row == 2 ? D0 : across == wide - 1 ? D3 : D2;
    }
  }
  return -1;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  if (kindAt(at) == NONE || roleAt(at) == WATERLINE) discard;
  int tone = reedTone(world);
  if (tone < 0) tone = pebbleTone(world);
  if (tone < 0) discard;
  putRaised(tone);
}
`;

export { SHORE_FRAG };
