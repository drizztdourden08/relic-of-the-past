/* @layer bridge-wasm @kind data */
const LEAVES_PAINT = `
const float BLOOMS_LIGHT = 0.30;
const float BLOOMS_DARK = 0.62;

ivec2 leafCell(ivec2 world) {
  ivec2 cell = ivec2(floor(vec2(world) / 3.0)), best = cell;
  float nearest = 1e9;
  for (int row = -1; row <= 1; row += 1) {
    for (int col = -1; col <= 1; col += 1) {
      ivec2 other = cell + ivec2(col, row);
      vec2 away = vec2(world) - (vec2(other) + 0.15 + 0.7 * vec2(chance(other, 11), chance(other, 12))) * 3.0;
      float far = dot(away, away * vec2(1.0, 1.5));
      if (far < nearest) { nearest = far; best = other; }
    }
  }
  return best;
}

float litOf(Spot spot, float grain) {
  bool isCrown = spot.sort == CROWN, isDark = u_isDark > 0.5;
  float lit = isDark ? smoothstep(0.27, 0.52, spot.light) : isCrown ? smoothstep(0.282, 0.322, spot.light) : smoothstep(0.15, 0.5, spot.light);
  return clamp(lit * 0.66 + 0.06 + (grain > 0.84 ? 0.30 : grain < 0.14 ? -0.16 : 0.0), 0.0, 1.0);
}

vec3 turnedLeaf(Spot spot, float leaf, float broad, float lit) {
  int own = hueOf(spot.own.x), other = neighbourOf(own, spot.own.y);
  bool isCrown = spot.sort == CROWN;
  if (leaf > 1.0 - (0.02 + spot.own.z * 0.10) * smoothstep(0.62, 0.35, broad) * 2.2) return leafTone(LEFT_GREEN, lit);
  float golden = drift(spot.world, 7.0, 27) * 0.62 + spot.sunny * 0.62 + (leaf - 0.5) * 0.10;
  if (isCrown && u_isDark < 0.5 && golden > 0.86) return mix(leafTone(own, lit), leafTone(GOLD, min(1.0, lit + 0.22)), 0.72);
  float second = floor(smoothstep(0.40, 0.68, broad + (leaf - 0.5) * 0.16) * 4.0 + 0.5) / 4.0 * 0.85;
  return mix(leafTone(own, lit), leafTone(other, lit), second);
}

vec3 autumnLeaves(Spot spot, float leaf, float grain, float broad, float lit) {
  float turned = smoothstep(0.0, 1.0, u_autumn * 1.9 - spot.own.x * 0.5 - broad * 0.4);
  if (u_autumn <= 0.0 || turned <= grain * 0.98) return spot.color;
  vec3 tone = turnedLeaf(spot, leaf, broad, lit);
  if (spot.sort == CROWN) return drift(spot.world, 5.0, 28) > 0.70 ? tone * 0.90 : tone;
  tone *= spot.light / max(0.01, lightOf(tone)) * 1.05;
  return mix(spot.color, tone, spot.sort == BUSH ? 0.45 : u_isDark > 0.5 ? 0.6 : 0.3);
}

vec3 springLeaves(Spot spot, vec3 color, float leaf, float grain, float broad, float lit) {
  if (u_spring <= 0.0) return color;
  bool isCrown = spot.sort == CROWN, isDark = u_isDark > 0.5, hasOpened = smoothstep(0.0, 1.0, u_spring * 1.6 - broad * 0.6) > 0.02 + grain * 0.3;
  if (isDark) {
    vec3 fresh = spot.own.x < BLOOMS_DARK && leaf > 0.12 ? darkBlossom(spot.own.y, min(1.0, lit + (grain > 0.9 ? 0.12 : 0.0))) : spot.light * vec3(0.86, 1.10, 0.92);
    return hasOpened ? mix(color, fresh, isCrown ? 1.0 : 0.6) : color;
  }
  if (spot.color.g <= max(spot.color.r, spot.color.b) + 0.02) return color;
  if (isCrown && spot.own.x < BLOOMS_LIGHT && hasOpened && leaf > 0.08) return lightBlossom(spot.own.y, lit);
  vec3 fresh = isCrown ? mix(vec3(0.175, 0.375, 0.185), vec3(0.265, 0.510, 0.235), lit) : spot.color * vec3(1.10, 1.10, 0.95) + vec3(0.015, 0.02, 0.0);
  return mix(color, fresh, u_spring);
}

bool isLeaf(Spot spot) {
  if (spot.top < 0.19) return false;
  if (u_isDark > 0.5) return spot.sort != BUSH && (spot.color.g >= spot.color.r * 0.98 || spot.color.b > spot.color.g * 0.75);
  return spot.color.g > max(spot.color.r, spot.color.b) + 0.02 || (spot.sort == SHRUB && spot.color.r > spot.color.g);
}

vec3 paintLeaves(Spot spot) {
  if (!isLeaf(spot)) return spot.color;
  ivec2 cell = leafCell(spot.world - stirred(spot.world, spot.world / 9, 1.0));
  float leaf = chance(cell, 21), grain = chance(cell, 22);
  float broad = drift(spot.world + ivec2(spot.own.xy * 90.0), 19.0, 24) * 0.75 + drift(spot.world, 8.0, 25) * 0.25, lit = litOf(spot, grain);
  return springLeaves(spot, autumnLeaves(spot, leaf, grain, broad, lit), leaf, grain, broad, lit);
}
`;

export { LEAVES_PAINT };
