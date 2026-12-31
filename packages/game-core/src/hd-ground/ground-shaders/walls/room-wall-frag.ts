/* @layer bridge-wasm @kind data */
import { BLOCK_TONE } from './block-tone';
import { FOOT_TONE } from './foot-tone';
import { WALL_HEAD } from './wall-head';

const ROOM_WALL_FRAG = `${WALL_HEAD}
uniform sampler2D u_bent;
const int SLOT = 128;
const int LAST_BLOCK = 28;
void put(int tone) { o_color = vec4(float(tone + 1) / 255.0, 0.0, 0.0, 1.0); }
int toneAt(ivec2 at) { return (byteOf(texelFetch(u_bent, at, 0).a) & 63) - 1; }
${BLOCK_TONE}${FOOT_TONE}
bool hasBlackBeside(ivec2 at) {
  for (int row = -2; row <= 2; row += 1)
    for (int col = -2; col <= 2; col += 1) if (rawAt(at + ivec2(col, row), WALL_FAMILY) == 0) return true;
  return false;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int role = roleAt(at), ink = inkAt(at), family = familyOf(role, ink), step = ink & 15, row = ink / 16;
  if (role >= BLOCK && role <= LAST_BLOCK) {
    int tone = blockTone(world, role - BLOCK, codeAt(at));
    if (tone < 0) discard;
    put(SLOT + tone);
    return;
  }
  if (family == WALL_FAMILY) {
    int tone = toneAt(at);
    put(SLOT + (tone < 8 && levelOf(family, ink) != 0 && !hasBlackBeside(at) ? 10 : tone));
    return;
  }
  int found = family > WALL_FAMILY ? footTone(at, world, row) : (row == 3 || row == 4) && step >= 10 && step <= 12 ? earthTone(at, world, row) : -1;
  if (found < 0) discard;
  put(SLOT + 64 + (row - 3) * 32 + found);
}
`;

export { ROOM_WALL_FRAG };
