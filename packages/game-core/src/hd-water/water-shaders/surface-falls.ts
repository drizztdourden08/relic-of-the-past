/* @layer bridge-wasm @kind data */
const SURFACE_FALLS = `
float dropAt(vec2 at, float high) {
  float cell = floor(at.x / 5.0), found = 0.0;
  for (int turn = 0; turn < 2; turn += 1) {
    float seed = hash(vec2(cell, float(turn) * 7.0)), age = fract(u_time * (0.9 + seed * 0.5) + seed * 5.0), round = floor(u_time * (0.9 + seed * 0.5) + seed * 5.0);
    float start = hash(vec2(cell + round * 3.1, float(turn))), leap = 9.0 + 14.0 * start;
    vec2 drop = vec2((cell + start) * 5.0 + (seed - 0.5) * 12.0 * age, leap * 4.0 * age * (1.0 - age));
    found = max(found, step(abs(at.x - drop.x), 0.5) * step(abs(high - drop.y), 0.75));
  }
  return found;
}

vec3 foamAt(vec2 at, float level) {
  float billow = noise(vec2(at.x / 5.0, at.y / 3.6 + u_time * 1.7)) * 0.6 + noise(vec2(at.x / 2.3 + u_time * 0.8, at.y / 2.0 + u_time * 2.4)) * 0.4;
  return waterStep(level + billow * 4.0);
}

vec3 atTheLip(vec3 color, vec2 at, float top) {
  float bend = 1.6 + 4.2 * noise(vec2(at.x / 7.0, u_time * 0.45));
  if (top > bend + 2.5) return color;
  float over = top / bend, gleam = noise(vec2(at.x / 3.2, u_time * 0.9)) * 2.2;
  if (over < 0.45) return waterStep(4.2 + gleam);
  return over < 1.0 ? waterStep(6.0 + gleam) : mix(color, waterStep(4.4 + gleam), 0.55);
}

vec3 atTheSide(vec3 color, Sheet sheet, float inside, float row) {
  float fray = 0.5 + 3.0 * noise(vec2(row, (airTime(sheet.top) - u_time * 1.1) * 9.0)) * (0.4 + 0.6 * sheet.down);
  if (inside >= fray) return color;
  return inside < fray - 0.8 ? sheet.rock : waterStep(5.4);
}

vec3 sheetWater(vec2 at, Sheet sheet) {
  return atTheSide(atTheLip(bodyOf(at, sheet), at, sheet.top), sheet, sheet.side, sheet.across > 0.0 ? 3.0 : 11.0);
}

vec3 jetWater(vec2 at, Sheet sheet) {
  float reach = 7.0 + 3.6 * smoothstep(0.0, 26.0, sheet.top), off = sheet.across / reach;
  if (abs(off) >= 1.0) return sheet.rock;
  vec3 color = bodyOf(vec2(at.x - sheet.across + asin(off) * reach * 1.25, at.y), sheet);
  color *= 1.0 - 0.42 * smoothstep(0.25, 1.0, off) - 0.22 * smoothstep(0.6, 1.0, -off);
  float shine = step(abs(off + 0.42), 0.13) * step(0.36, noise(vec2(at.x / 5.0, (airTime(sheet.top) - u_time) * 6.0)));
  color = mix(color, whiteOf(0.5), shine * 0.75);
  return atTheSide(atTheLip(color, at, sheet.top + 1.0), sheet, reach - abs(sheet.across), off > 0.0 ? 3.0 : 11.0);
}

vec3 fallingWater(vec2 area) {
  vec2 at = area + u_home;
  Sheet sheet = sheetAt(area);
  vec3 color = u_room > 0.5 ? jetWater(at, sheet) : sheetWater(at, sheet);
  float mound = (4.0 + 4.5 * noise(vec2(at.x / 5.5, u_time * 1.5)) + 2.0 * noise(vec2(at.x / 2.2 + 9.0, u_time * 2.6))) * (1.0 - 0.45 * u_room);
  float haze = clamp(1.0 - sheet.foot / (mound * 2.6), 0.0, 1.0);
  color = mix(color, whiteOf(0.1), inSteps(haze * 0.5, noise(at / 5.0 + vec2(0.0, u_time)) - 0.5));
  if (sheet.foot < mound) color = foamAt(at, 4.4 + 2.2 * sheet.foot / mound);
  return dropAt(at, sheet.foot) > 0.5 ? whiteOf(0.7) : color;
}

vec3 spray(vec3 color, vec2 area, float fall) {
  if (fall > 0.5) return color;
  float near = texture(u_falls, area / u_size).b;
  if (near <= 0.0) return color;
  vec2 at = area + u_home;
  float away = (1.0 - near) * 44.0, drift = away - u_time * 9.0;
  float churn = noise(vec2(at.x / 4.4, at.y / 3.0 + u_time * 0.7)) * 0.55 + noise(vec2(at.x / 2.0 + u_time * 0.5, at.y / 1.7 - u_time * 1.1)) * 0.45;
  float lace = abs(noise(vec2(at.x / 6.0, at.y / 4.0) + vec2(0.3 * u_time, drift * 0.05)) - 0.5) * 2.0;
  vec3 misty = mix(color, whiteOf(0.05), 0.42 * inSteps(smoothstep(0.35, 1.0, near), churn - 0.5));
  if (away < 5.0 + 6.0 * churn) return foamAt(at, 4.4 - 0.12 * away);
  bool isLace = lace < 0.24 * smoothstep(0.25, 0.8, near) || churn > 1.12 - 0.42 * near;
  return isLace ? mix(misty, tone(3), 0.85) : misty;
}
`;

export { SURFACE_FALLS };
