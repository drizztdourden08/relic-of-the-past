/* @layer bridge-wasm @kind data */
const SURFACE_FALLS = `
vec3 atTheLip(vec3 color, vec2 at, Sheet sheet) {
  float past = sheet.top - lipAt(floor(at.x), sheet), bend = 5.0;
  if (past > bend) return color;
  float over = past / bend, gleam = noise(vec2(at.x / 4.0, u_time * 0.8));
  vec3 bent = fallTone(3.2 + 2.6 * gleam * smoothstep(0.1, 0.6, over));
  return mix(bent, color, inSteps(smoothstep(0.45, 1.0, over), 0.0));
}

float frayOf(Sheet sheet, float row) {
  float fallen = airTime(sheet.top) - u_time * (0.88 + 0.24 * sheet.rhythm);
  float wide = noise(vec2(row + sheet.rhythm * 31.0, fallen * 4.2)), fine = noise(vec2(row * 2.0 + 5.0, fallen * 15.0));
  return 0.3 + (3.6 * wide * wide + 1.6 * fine) * (0.35 + 0.75 * sheet.down);
}

vec3 sheetWater(vec2 at, Sheet sheet) {
  float fray = frayOf(sheet, sheet.across > 0.0 ? 3.0 : 11.0);
  if (sheet.side < fray) return sheet.rock;
  vec3 color = atTheLip(bodyOf(at, sheet), at, sheet);
  return sheet.side < fray + 1.0 ? mix(sheet.rock, color, 0.6) : color;
}

vec3 jetWater(vec2 at, Sheet sheet) {
  float reach = 7.0 + 3.6 * smoothstep(0.0, 26.0, sheet.top), off = sheet.across / reach;
  float inside = reach - abs(sheet.across) - 0.7 * frayOf(sheet, off > 0.0 ? 3.0 : 11.0);
  if (inside < 0.0) return sheet.rock;
  vec3 color = bodyOf(vec2(at.x - sheet.across + asin(clamp(off, -1.0, 1.0)) * reach * 1.25, at.y), sheet);
  color *= 1.08 - 0.40 * smoothstep(0.1, 1.0, off) - 0.24 * smoothstep(0.55, 1.0, -off);
  return color * mix(0.5, 1.0, inSteps(smoothstep(-0.5, 5.0, sheet.top), 0.0));
}

vec3 fallingWater(vec2 area, Sheet sheet) {
  vec2 at = floor(area + u_home) + 0.5;
  return u_room > 0.5 ? jetWater(at, sheet) : sheetWater(at, sheet);
}
`;

export { SURFACE_FALLS };
