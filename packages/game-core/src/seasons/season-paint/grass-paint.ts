/* @layer bridge-wasm @kind data */
const GRASS_PAINT = `
bool isLightGrass(vec3 color, float top) {
  float green = color.g - max(color.r, color.b);
  return green >= 0.035 && top >= 0.16 && green / top >= 0.34;
}
bool isDarkGrass(vec3 color, float top) {
  return top > 0.16 && color.g > color.r * 0.86 && color.g < color.r * 1.25 && color.b < top * 0.64;
}

vec3 flowerTone(float dice) {
  if (u_isDark > 0.5) return dice < 0.4 ? vec3(0.70, 0.56, 0.86) : dice < 0.7 ? vec3(0.82, 0.46, 0.70) : vec3(0.62, 0.84, 0.80);
  return dice < 0.4 ? vec3(0.97, 0.95, 0.88) : dice < 0.7 ? vec3(0.96, 0.72, 0.80) : vec3(0.97, 0.87, 0.42);
}

vec3 withFlowers(Spot spot, vec3 color) {
  if (!spot.isOpen || u_spring <= 0.0) return color;
  const ivec2 ROOM = ivec2(8, 7);
  ivec2 cell = ivec2(floor(vec2(spot.world) / vec2(ROOM)));
  ivec2 away = spot.world - stirred(cell * ROOM, cell, 1.0) - (cell * ROOM + ivec2(2 + int(chance(cell, 71) * 4.0), 2 + int(chance(cell, 72) * 3.0)));
  bool isThere = chance(cell, 74) < smoothstep(0.55, 0.82, drift(cell * ROOM, 38.0, 73)) * 0.42 * u_spring;
  int reach = chance(cell, 76) < 0.45 ? 0 : 1;
  if (!isThere || abs(away.x) + abs(away.y) > reach || (away.y == 1 && chance(cell, 77) < 0.4)) return color;
  vec3 petal = flowerTone(chance(cell / 5, 75));
  if (away == ivec2(0)) return reach == 0 ? petal : u_isDark > 0.5 ? vec3(0.95, 0.90, 0.72) : vec3(0.93, 0.74, 0.25);
  return away.y == 1 ? petal * 0.82 : petal;
}

vec3 paintGrass(Spot spot) {
  bool isDark = u_isDark > 0.5;
  if (isDark ? !(spot.sort == GRASS && isDarkGrass(spot.color, spot.top)) : !isLightGrass(spot.color, spot.top)) return spot.color;
  float place = drift(spot.world, 46.0, 61) * 0.5 + drift(spot.world, 17.0, 62) * 0.32 + drift(spot.world, 5.0, 63) * 0.18;
  float dry = floor(smoothstep(0.34, 0.68, place) * 5.0) / 5.0, light = spot.light;
  vec3 color = spot.color;
  if (isDark) {
    color = mix(color, mix(light * vec3(1.19, 0.98, 0.66), light * vec3(1.20, 0.93, 0.78), dry), u_autumn * 0.72);
    color = mix(color, mix(light * vec3(1.00, 1.06, 0.70), light * vec3(1.05, 0.96, 1.10), dry), u_spring * 0.70);
    return withFlowers(spot, color);
  }
  float green = (spot.color.g - max(spot.color.r, spot.color.b)) / spot.top;
  vec3 old = mix(light * vec3(1.06, 1.03, 0.46), light * vec3(1.30, 1.08, 0.50) + vec3(0.02, 0.01, 0.0), dry);
  color = mix(color, old, u_autumn * (spot.sort == HEDGE ? 0.34 : 0.62) * smoothstep(0.34, 0.46, green));
  return withFlowers(spot, mix(color, color * vec3(1.06, 1.03, 0.93) + vec3(0.012, 0.012, 0.0), u_spring));
}
`;

export { GRASS_PAINT };
