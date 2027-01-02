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

uvec4 markBy(vec3 color, ivec2 world, uint row) {
  float top = topOf(color);
  ivec2 tree = world / 64;
  if (row == CROWN_ROW) return uvec4(uint(CROWN), uint(chance(tree, 1) * 255.0), uint(chance(tree, 2) * 255.0), 128u);
  return (u_isDark > 0.5 ? isDarkGrass(color, top) : isLightGrass(color, top)) ? uvec4(uint(GRASS), 0u, 0u, 0u) : uvec4(0u);
}

vec3 painted(vec3 color, ivec2 at, uint layer) {
  if (layer > OVERLAY) return color;
  uvec4 mark = u_isBare > 0.5 ? markBy(color, at + ivec2(u_home), texelFetch(u_entries, at - ivec2(u_view), 0).r / 16u) : texelFetch(u_marks, at, 0);
  vec2 own = vec2(mark.gb) / 255.0;
  Spot spot = Spot(color, lightOf(color), topOf(color), at + ivec2(u_home), int(mark.r), vec3(own, fract(own.x * 7.31 + own.y * 3.17)), float(mark.a) / 255.0, int(mark.r) == GRASS && mark.g == 255u);
  return spot.sort >= CROWN && spot.sort <= BUSH ? paintLeaves(spot) : layer <= GROUND_OVER ? paintGrass(spot) : color;
}

vec3 paintedPlant(vec3 color, ivec2 frame, uint number) {
  for (int at = 0; at < 4; at += 1) {
    if (int(u_plants[at].x) != int(number)) continue;
    vec2 own = u_plantOwn[at].xy;
    ivec2 world = frame - ivec2(u_plants[at].yz) + ivec2(own * 255.0);
    return paintLeaves(Spot(color, lightOf(color), topOf(color), world, BUSH, vec3(own, fract(own.x * 7.31 + own.y * 3.17)), 0.5, false));
  }
  return color;
}

vec3 paintedUnderVeil(vec3 color, ivec2 frame, ivec2 at, uint layer) {
  if (u_veil > 0.99) return painted(color, at, layer);
  vec3 before = texelFetch(u_palette, ivec2(int(texelFetch(u_entries, frame, 0).r), 0), 0).rgb;
  if (distance(color, before) < 0.03) return painted(color, at, layer);
  return clamp(color + (painted(before, at, layer == OVERLAY ? GROUND : layer) - before) * u_veil, 0.0, 1.0);
}

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  vec3 color = texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb;
  o_color = vec4(color, 1.0);
  uvec2 mask = texelFetch(u_mask, frame, 0).rg;
  uint layer = mask.r;
  bool isInside = all(greaterThanEqual(at, ivec2(0))) && all(lessThan(at, ivec2(u_size)));
  if (!isInside && u_isFirst < 0.5) discard;
  if (layer == HUD || layer == GAP || u_bright < 0.02) return;
  vec3 full = min(vec3(1.0), color / u_bright);
  if (layer == BODY) full = paintedPlant(full, frame, mask.g);
  else if (isInside) full = paintedUnderVeil(full, frame, at, layer);
  o_color.rgb = seasonLook(full) * u_bright;
}
`;

export { SEASON_FRAG };
