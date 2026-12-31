/* @layer bridge-wasm @kind data */
import { DICE } from './dice';
import { FOOT_MARK } from './foot-mark';
import { SHADER_HEAD } from './shader-head';
import { SORTED_KIND } from './sorted-kind';

const LAND_FRAG = `${SHADER_HEAD}${SORTED_KIND}${DICE}${FOOT_MARK}
uniform sampler2D u_field;

bool isCutNear(ivec2 at) {
  for (int row = -1; row <= 1; row += 1) {
    for (int col = -1; col <= 1; col += 1) if (kindAt(at + ivec2(col, row) * 5) == STUB) return true;
  }
  return false;
}

bool isTallAt(ivec2 at) { return kindAt(at) == TALL; }

float straightness(ivec2 at, ivec2 over, ivec2 along) {
  float most = 0.0;
  for (int off = -5; off <= 5; off += 1) {
    ivec2 edge = at + over * off;
    if (isTallAt(edge) == isTallAt(edge - over)) continue;
    bool isUpper = isTallAt(edge);
    int same = 0;
    for (int step = -6; step <= 6; step += 1) {
      int here = kindAt(edge + along * step), before = kindAt(edge - over + along * step);
      if ((here == TALL) == isUpper && (before == TALL) != isUpper && !isBare(isUpper ? before : here)) same += 1;
    }
    if (same >= 10) most = max(most, 1.0 - float(abs(off)) / 7.0);
  }
  return most;
}

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int kind = kindAt(at);
  vec4 field = texelFetch(u_field, at, 0);
  float under = field.g;
  if (isGreen(kind) || kind == DIRT || kind == TALL || kind == BROW) {
    float soilLine = field.r + (drift(world, 5.0, 1) - 0.5) * 0.5 + (drift(world, 2.3, 2) - 0.5) * 0.2;
    float tallLine = field.g + (drift(world, 9.0, 3) - 0.5) * 0.62 + (drift(world, 3.0, 4) - 0.5) * 0.3;
    if (field.g > 0.02 && field.g < 0.98) {
      float straight = max(straightness(at, ivec2(1, 0), ivec2(0, 1)), straightness(at, ivec2(0, 1), ivec2(1, 0)));
      tallLine += straight * ((drift(world, 11.0, 5) - 0.5) * 2.4 + (drift(world, 4.0, 6) - 0.5) * 1.0 - 0.12);
    }
    under += (tallLine - field.g) * min(1.0, (1.0 - field.g) * 3.0);
    if (soilLine > 0.5) kind = DIRT;
    else if (tallLine > 0.5) kind = TALL;
    else if (kind != BROW && kind != RIM) kind = field.g > 0.0 && isCutNear(at) ? STUB : kind == STUB ? STUB : GRASS;
  }
  float slow = drift(world, 52.0, 51) * 0.55 + drift(world, 21.0, 52) * 0.3 + drift(world, 8.0, 53) * 0.15;
  o_color = vec4(float(kind) / 255.0, slow, clamp(under, 0.0, 1.0), stands(kindAt(at)) ? footMark(at) : 1.0);
}
`;

export { LAND_FRAG };
