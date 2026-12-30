/* @layer bridge-wasm @kind data */
import { WIND_GLSL } from '../../wind-now';
import { CROWN_TONES } from './crown-tones';
import { GRASS_PAINT } from './grass-paint';
import { LEAVES_PAINT } from './leaves-paint';
import { SEASON_HEAD } from './season-head';
import { WIND_STIR } from './wind-stir';

const SEASON_FRAG = `${SEASON_HEAD}${WIND_GLSL}${WIND_STIR}${CROWN_TONES}${LEAVES_PAINT}${GRASS_PAINT}
vec3 seasonLook(vec3 color) {
  float grey = lightOf(color);
  return clamp(mix(vec3(grey), color, u_saturation) * u_gain * mix(u_shade, vec3(1.0), smoothstep(0.1, 0.65, grey)), 0.0, 1.0);
}

uvec4 markOfLeaf(ivec2 at, uvec4 mark) {
  if (int(mark.r) != CROWN) return mark;
  ivec2 cell = leafCell(at + ivec2(u_home)), reach = ivec2(round((vec2(chance(cell, 31), chance(cell, 32)) - 0.5) * vec2(17.0, 9.0)));
  uvec4 beside = texelFetch(u_marks, clamp(at + reach, ivec2(0), ivec2(u_size) - 1), 0);
  return int(beside.r) == CROWN ? uvec4(mark.r, beside.gb, mark.a) : mark;
}

vec3 painted(vec3 color, ivec2 at, uint layer) {
  if (layer > OVERLAY) return color;
  uvec4 mark = markOfLeaf(at, texelFetch(u_marks, at, 0));
  vec2 own = vec2(mark.gb) / 255.0;
  Spot spot = Spot(color, lightOf(color), topOf(color), at + ivec2(u_home), int(mark.r), vec3(own, fract(own.x * 7.31 + own.y * 3.17)), float(mark.a) / 255.0, int(mark.r) == GRASS && mark.g == 255u);
  return spot.sort >= CROWN && spot.sort <= BUSH ? paintLeaves(spot) : layer <= GROUND_OVER ? paintGrass(spot) : color;
}

vec3 paintedUnderVeil(vec3 color, ivec2 frame, ivec2 at, uint layer) {
  if (u_veil > 0.99) return painted(color, at, layer);
  vec3 before = texelFetch(u_palette, ivec2(int(texelFetch(u_entries, frame, 0).r), 0), 0).rgb;
  if (distance(color, before) < 0.03) return painted(color, at, layer);
  return clamp(color + (painted(before, at, layer == OVERLAY ? GROUND : layer) - before) * u_veil, 0.0, 1.0);
}

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  vec3 color = texelFetch(u_picture, frame, 0).rgb;
  o_color = vec4(color, 1.0);
  uint layer = texelFetch(u_mask, frame, 0).r;
  bool isInside = all(greaterThanEqual(at, ivec2(0))) && all(lessThan(at, ivec2(u_size)));
  if (!isInside && u_isFirst < 0.5) discard;
  if (layer == HUD || layer == GAP || u_bright < 0.02) return;
  vec3 full = min(vec3(1.0), color / u_bright);
  if (isInside) full = paintedUnderVeil(full, frame, at, layer);
  o_color.rgb = seasonLook(full) * u_bright;
}
`;

export { SEASON_FRAG };
