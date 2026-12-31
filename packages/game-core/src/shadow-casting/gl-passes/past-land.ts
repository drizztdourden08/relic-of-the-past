/* @layer bridge-wasm @kind data */
import { LAND_FOLD } from '../../land-end/land-fold';
import { AIR_CAST } from './air-cast.constants';

const PAST_LAND = `
const float STARTS_BEFORE = 9.0;
const float SNOW_SHARE = 6.0;
const float BESIDE[5] = float[5](0.0, 20.0, -20.0, 36.0, -36.0);
${LAND_FOLD}
vec4 landOf(vec2 area) {
  vec2 inside = clamp(area, vec2(0.5), u_size - 0.5);
  return texelFetch(u_marks, ivec2(inside.x, inside.y + u_size.y), 0);
}

vec3 landAt(vec2 area) { return landOf(area).rgb; }

bool isGround(vec2 frame) {
  if (any(lessThan(frame, vec2(0.0))) || any(greaterThanEqual(frame, u_frame))) return false;
  uint layer = texelFetch(u_mask, ivec2(frame), 0).r;
  return layer == 1u || layer == 2u;
}

vec3 drawnShare(vec2 area) {
  vec3 shown = vec3(0.02), known = vec3(0.02);
  for (int at = 1; at < 5; at += 1) {
    vec2 there = clamp(area + vec2(0.0, BESIDE[at]), vec2(0.5), u_size - 0.5);
    if (!isGround(there - u_view)) continue;
    shown += artAt(there - u_view);
    known += landAt(there);
  }
  return clamp(shown / known, 0.2, mix(SNOW_SHARE, 1.4, u_landFeet));
}

vec3 groundLaid(vec3 art, vec2 area) {
  vec4 land = landOf(area);
  if (land.a > 0.75 || u_parts.z > 0.5) return art;
  vec3 share = drawnShare(area);
  return land.rgb * (topOf(abs(share - 1.0)) < 0.12 ? vec3(1.0) : min(share, 1.0));
}

vec3 artOfLand(vec2 area) {
  if (isGround(area - u_view)) return groundLaid(artAt(area - u_view), area);
  return min(landAt(area) * drawnShare(area), vec3(mix(0.95, 1.4, u_landFeet)));
}

vec2 waterPlace(vec2 area, vec2 low, vec2 high) {
  bool isWater = texelFetch(u_marks, ivec2(area), 0).b > 0.5;
  for (int at = 0; at < 5; at += 1) {
    vec2 there = area + vec2(0.0, BESIDE[at]);
    bool isLike = at == 0 || (isWater && all(greaterThan(there, low)) && all(lessThan(there, high)) && texelFetch(u_marks, ivec2(there), 0).b > 0.5);
    if (isLike && isGround(there - u_view)) return there - u_view;
  }
  return vec2(-1.0);
}

Spot withoutLamps(Spot spot) {
  spot.lamps = vec3(0.0);
  spot.glow = 0.0;
  spot.feet = 0.0;
  return spot;
}

float gapShare(vec2 area, vec2 past) {
  vec2 away = max(vec2(0.0), max(u_other.xy - area, area - u_other.zw));
  float own = 1.0 / (dot(past, past) + 9.0), other = 1.0 / (dot(away, away) + 9.0);
  return max(away.x, away.y) > 0.0 ? u_gap * own / (own + other) : 0.0;
}

float pastEdge(vec2 area, vec2 low, vec2 high) {
  vec2 before = mix(vec2(-1e3), low - area, greaterThan(u_drawn.xy, vec2(0.5)));
  vec2 after = mix(vec2(-1e3), area - high, lessThan(u_drawn.zw, u_frame - 0.5));
  return max(max(before.x, before.y), max(after.x, after.y));
}

float inBlur(uvec2 mask, float edge) {
  bool isPlain = mask.r == 6u && (mask.g == 0u || mask.g == ${AIR_CAST} || u_castLight[int(mask.g)].a <= 0.5);
  return isPlain ? 1.0 - smoothstep(-STARTS_BEFORE - 18.0, -STARTS_BEFORE, edge) : 1.0;
}

vec3 blurred(vec2 frame, vec3 sharp, float edge, vec2 past) {
  float radius = blurAt(edge);
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int tap = 0; tap < 48; tap += 1) {
    float turn = float(tap) * 2.39996, reach = radius * sqrt((float(tap) + 0.5) / 48.0);
    vec4 there = texture(u_soft, clamp((frame + vec2(cos(turn), sin(turn)) * reach + alongBorder(past, float(tap))) / u_frame, 0.0, 1.0));
    sum += there.rgb;
    weight += there.a;
  }
  return weight > 1.0 ? mix(sharp, sum / weight, smoothstep(-STARTS_BEFORE, 3.0, edge)) : sharp;
}
`;

export { PAST_LAND };
