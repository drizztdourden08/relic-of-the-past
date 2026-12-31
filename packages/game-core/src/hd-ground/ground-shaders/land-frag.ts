/* @layer bridge-wasm @kind data */
import { DICE } from './dice';
import { FOOT_MARK } from './foot-mark';
import { SHADER_HEAD } from './shader-head';
import { SORTED_KIND } from './sorted-kind';

const LAND_FRAG = `${SHADER_HEAD}${SORTED_KIND}${DICE}${FOOT_MARK}
uniform sampler2D u_field;

void main() {
  ivec2 at = ivec2(v_at), world = at + ivec2(u_home);
  int kind = kindAt(at);
  vec4 field = texelFetch(u_field, at, 0);
  if (isGreen(kind) || kind == DIRT || kind == TALL || kind == BROW) {
    float soilLine = field.r + (drift(world, 5.0, 1) - 0.5) * 0.5 + (drift(world, 2.3, 2) - 0.5) * 0.2;
    float tallLine = field.g + (drift(world, 9.0, 3) - 0.5) * 0.62 + (drift(world, 3.0, 4) - 0.5) * 0.3;
    if (soilLine > 0.5) kind = DIRT;
    else if (tallLine > 0.5) kind = TALL;
    else if (kind != BROW && kind != RIM) kind = GRASS;
  }
  float slow = drift(world, 52.0, 51) * 0.55 + drift(world, 21.0, 52) * 0.3 + drift(world, 8.0, 53) * 0.15;
  o_color = vec4(float(kind) / 255.0, slow, 0.0, stands(kindAt(at)) ? footMark(at) : 1.0);
}
`;

export { LAND_FRAG };
