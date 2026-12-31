/* @layer bridge-wasm @kind data */
import { LIP_FIND } from './lip-find';
import { LIP_TONE } from './lip-tone';
import { WALL_HEAD } from './wall-head';

const CLIFF_FRAG = `${WALL_HEAD}${LIP_FIND}
uniform sampler2D u_rock;
uniform sampler2D u_bent;
const int MOSS = 48;
const int SLOT = 128;
${LIP_TONE}
void put(int tone) { o_color = vec4(float(SLOT + tone + 1) / 255.0, 0.0, 0.0, 1.0); }
int toneAt(ivec2 at) { return isInside(at) && familyOf(roleAt(at), inkAt(at)) == CLIFF_FAMILY ? (byteOf(texelFetch(u_bent, at, 0).a) & 63) - 1 : NO_LEVEL; }

bool isDarkRound(ivec2 at) {
  for (int row = -2; row <= 2; row += 1) {
    for (int col = -3; col <= 3; col += 1) {
      int level = rawAt(at + ivec2(col, row), CLIFF_FAMILY);
      if (level < 0 || level > 1) return false;
    }
  }
  return true;
}

int mossTone(ivec2 at, ivec2 world, int tone) {
  int far = 0, lip = 9;
  if (tone < 24) return tone;
  for (int up = 1; up <= 22; up += 1) if (groundOf(inkAt(at - ivec2(0, up))) == 1) { far = up; break; }
  if (far < 2) return tone;
  for (int up = 4; up >= 1; up -= 1) { int above = toneAt(at - ivec2(0, up)); if (above >= 0 && above < 24) lip = up; }
  float many = drift(world, 23.0, 626) * 0.55 + drift(world, 4.0, 627) * 0.45;
  if (lip > 4 || many < 0.47 + float(lip) * 0.04 + float(far) * 0.004) return tone;
  return MOSS + (tone / 5 - 5) * 2 + (lip <= 1 || many > 0.7 ? 1 : 0);
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int ink = inkAt(at), tone = toneAt(at), other = -1;
  if (isLipAt(at)) { put(lipTone(at, world)); return; }
  if (ink == 0x27) other = endTone(at, world);
  if (other < 0 && ink >= 0x21 && ink <= 0x27 && ink != 0x25 && ink != 0x26) other = rungTone(at, world);
  if (other >= 0) { put(other); return; }
  if (tone < 0) discard;
  int raw = rawAt(at, CLIFF_FAMILY);
  if (tone < 8 && raw != 0 && !(raw == 1 && isDarkRound(at))) tone = 10;
  put(mossTone(at, world, tone));
}
`;

export { CLIFF_FRAG };
