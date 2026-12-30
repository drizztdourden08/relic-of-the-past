/* @layer bridge-wasm @kind data */
import { SHADER_HEAD } from './shader-head';
import { SORTED_KIND } from './sorted-kind';

const GROUND_FIELD_FRAG = `${SHADER_HEAD}${SORTED_KIND}
void main() {
  ivec2 at = ivec2(v_at);
  vec2 soil = vec2(0.0), tall = vec2(0.0), far = vec2(0.0);
  float wet = 0.0;
  for (int row = -6; row <= 6; row += 1) {
    for (int col = -6; col <= 6; col += 1) {
      int kind = kindAt(at + ivec2(col, row));
      float reach = float(col * col + row * row);
      if (kind == NONE && reach < 17.0) wet = 1.0;
      if (isBare(kind)) continue;
      float near = exp(-reach / 5.0), wide = exp(-reach / 20.0);
      soil += vec2(isSoil(kind) ? near : 0.0, near);
      tall += vec2(kind == TALL ? wide : 0.0, wide);
    }
  }
  for (int row = -7; row <= 7; row += 1) {
    for (int col = -7; col <= 7; col += 1) {
      int kind = kindAt(at + ivec2(col, row) * 2);
      if (isBare(kind)) continue;
      far += vec2(isSoil(kind) ? 1.0 : 0.0, 1.0);
    }
  }
  o_color = vec4(soil.x / max(soil.y, 1e-4), tall.x / max(tall.y, 1e-4), far.x / max(far.y, 1e-4), wet);
}
`;

export { GROUND_FIELD_FRAG };
