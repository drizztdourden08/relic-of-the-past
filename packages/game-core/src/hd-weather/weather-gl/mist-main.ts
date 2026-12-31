/* @layer bridge-wasm @kind data */
import { MIST_LIMIT } from './mist-limit';

const MIST_MAIN = `
uniform float u_share;
uniform float u_mist;
uniform float u_thick;
uniform vec3 u_mistColor;
uniform sampler2D u_standing;
uniform sampler2D u_shelter;
uniform vec4 u_land;
uniform vec4 u_feet[49];
uniform vec4 u_trail[6];
const float THICKEST = 0.62;
${MIST_LIMIT}
float aboveFoot(vec2 frame, vec2 area, uvec2 mask) {
  if (mask.r == 6u && mask.g > 0u && mask.g < 49u) return max(0.0, u_feet[int(mask.g)].x - frame.y) * 1.3;
  return texelFetch(u_standing, ivec2(area), 0).r * 255.0;
}

float parting(vec2 foot) {
  float open = 1.0;
  for (int at = 0; at < 6; at += 1) {
    float away = length((foot - u_trail[at].xy) * vec2(1.0, 1.6));
    open = min(open, 1.0 - u_trail[at].z * (1.0 - smoothstep(5.0, 21.0, away)));
  }
  return open;
}

float lowVeil(vec2 world, vec2 area, float up) {
  vec2 foot = vec2(world.x, world.y + up), at = foot - u_drift * 0.55;
  float field = noise(at / vec2(86.0, 30.0)) * 0.5 + noise(at / vec2(37.0, 14.0) + vec2(4.0, u_time * 0.05)) * 0.32
    + noise(at / vec2(15.0, 6.5) + vec2(9.0, -u_time * 0.08)) * 0.18;
  float shelter = texture(u_shelter, area / u_land.zw).r;
  float bank = 0.36 + 0.5 * noise(foot / vec2(240.0, 150.0) + 17.0) + 0.6 * smoothstep(0.12, 0.6, shelter);
  return min(THICKEST, (0.14 + 0.62 * smoothstep(0.34, 0.72, field)) * bank) * (1.0 - smoothstep(3.0, 15.0, up)) * parting(foot) * u_thick;
}

float softVeil(vec2 world, vec2 inside, vec2 area) {
  float radius = 6.0 * smoothstep(0.0, 44.0, distance(inside, area) * 0.5), sum = 0.0;
  for (int tap = 0; tap < 12; tap += 1) {
    float turn = float(tap) * 2.39996;
    vec2 off = vec2(cos(turn), sin(turn)) * radius * sqrt((float(tap) + 0.5) / 12.0), there = clamp(inside + off, vec2(0.0), u_land.zw - 1.0);
    sum += lowVeil(world + off, there, texelFetch(u_standing, ivec2(there), 0).r * 255.0);
  }
  return sum / 12.0;
}

void main() {
  o_color = vec4(0.0);
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).rg;
  vec2 world = v_at + u_world, area = world - u_land.xy, inside = insideLand(area);
  if (u_goesOn > 0.5) inside = clamp(area, vec2(0.0), u_land.zw - 1.0);
  if (u_goesOn > 0.5 && isPast(v_at)) inside = turnedBack(area, max(vec2(0.0), u_drawn.xy + u_world - u_land.xy), min(u_land.zw, u_drawn.zw + u_world - u_land.xy));
  bool isOutside = distance(area, inside) > (u_goesOn > 0.5 ? 1.5 : 0.01), isLand = u_goesOn > 0.5 && isPast(v_at), isBeyond = isOutside && !isLand && isBlackSide(v_at.x);
  if (mask.r == 4u || (isOutside && !isBeyond && !isLand)) return;
  float past = distance(area, inside) * 0.5, wall = u_goesOn > 0.5 ? 0.0 : limitVeil(area, past, isBeyond);
  float veil = isLand && mask.r != 6u ? softVeil(world, inside, area) : lowVeil(world, inside, aboveFoot(v_at, inside, mask));
  veil = 1.0 - (1.0 - veil) * (1.0 - wall * (mask.r == 6u ? 0.4 : 1.0));
  vec3 lit = litAt(clamp(isLand ? v_at : v_at + inside - area, vec2(1.0), u_frame - 1.0));
  vec3 color = sqrt(min(vec3(1.0), u_mistColor * (0.3 + lit * 0.8))) * (0.88 + 0.12 * noise(world / vec2(19.0, 8.0)));
  color = mix(color, DEEP_MIST, u_goesOn > 0.5 ? 0.0 : deepness(past, wall));
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0, whole = u_mist * u_open * u_share * nearWoods(world);
  if (!isBeyond) { o_color = vec4(color * veil + grain * step(0.01, veil), veil) * whole; return; }
  vec3 land = texelFetch(u_landColors, ivec2(inside), 0).rgb;
  o_color = vec4(mix(sqrt(land * land * lit * (1.0 - 0.45 * smoothstep(0.0, 95.0, past))), color, veil) + grain, 1.0) * whole;
}
`;

export { MIST_MAIN };
