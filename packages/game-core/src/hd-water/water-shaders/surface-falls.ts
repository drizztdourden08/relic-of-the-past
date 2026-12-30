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

float sheetEdge(Sheet sheet) {
  float row = sheet.across > 0.0 ? 3.0 : 11.0, fallen = airTime(sheet.top) - u_time * (0.88 + 0.24 * sheet.rhythm);
  float wide = noise(vec2(row + sheet.rhythm * 31.0, fallen * 4.2)), fine = noise(vec2(row * 2.0 + 5.0, fallen * 15.0));
  return -(0.3 + 3.4 * wide * smoothstep(0.0, 9.0, sheet.top) + 1.2 * (fine - 0.4));
}

vec3 sheetWater(vec3 body, vec2 at, Sheet sheet) {
  vec3 color = atTheLip(body, at, sheet);
  return sheet.side < sheetEdge(sheet) + 0.9 ? mix(sheet.rock, color, 0.6) : color;
}

float jetReach(Sheet sheet) { return 7.0 + 3.6 * smoothstep(0.0, 26.0, sheet.top); }

vec3 jetWater(vec3 body, Sheet sheet) {
  float reach = jetReach(sheet), off = sheet.across / reach;
  if (reach - abs(sheet.across) < 0.7 * frayOf(sheet, off > 0.0 ? 3.0 : 11.0)) return sheet.rock;
  body *= 1.08 - 0.40 * smoothstep(0.1, 1.0, off) - 0.24 * smoothstep(0.55, 1.0, -off);
  return body * mix(0.5, 1.0, inSteps(smoothstep(-0.5, 5.0, sheet.top), 0.0));
}

vec3 fallingWater(vec2 area, Sheet sheet) {
  vec2 at = floor(area + u_home) + 0.5, round = at;
  float reach = jetReach(sheet);
  if (u_room > 0.5) round.x += asin(clamp(sheet.across / reach, -1.0, 1.0)) * reach * 1.25 - sheet.across;
  vec3 body = bodyOf(round, sheet);
  return u_room > 0.5 ? jetWater(body, sheet) : sheetWater(body, at, sheet);
}
`;

export { SURFACE_FALLS };
