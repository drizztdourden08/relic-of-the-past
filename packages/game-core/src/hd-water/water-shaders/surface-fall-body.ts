/* @layer bridge-wasm @kind data */
const SURFACE_FALL_BODY = `
float clumpAt(vec2 at, float air, float rhythm, float down) {
  float pace = 0.88 + 0.24 * rhythm, seed = rhythm * 57.0, fallen = air - u_time * pace;
  float sway = 5.0 * (noise(vec2(at.x / 13.0 + seed, fallen * 1.7)) - 0.5);
  float across = (at.x + sway) / 4.7 + seed;
  float big = noise(vec2(across, fallen * 4.6));
  float middle = noise(vec2(across * 1.9 + 11.0, fallen * 7.5 + 3.0));
  float torn = noise(vec2(across * 3.6 + 29.0, fallen * 13.0));
  float surge = 0.10 * sin(fallen * 5.0 + seed) + 0.06 * sin(fallen * 2.1 + seed * 2.0);
  return big * 0.62 + middle * 0.38 + surge - down * 0.34 * torn;
}

float clumpsAt(vec2 at, float air, Sheet sheet) {
  float wide = smoothstep(9.0, 22.0, sheet.side + abs(sheet.across));
  float first = clumpAt(at, air, sheet.rhythm, sheet.down);
  float second = clumpAt(at + vec2(37.0, 0.0), air * 0.94, fract(sheet.rhythm + 0.41), sheet.down);
  return max(first, second - mix(0.16, 0.035, wide));
}

float veilAt(vec2 at, float air, float own) {
  float slow = air - u_time * 0.74, bent = at.x + 2.4 * noise(vec2(slow * 2.2, own));
  float broad = noise(vec2(bent / 7.0 + own, slow * 3.2)), narrow = noise(vec2(bent / 2.8 + own + 9.0, slow * 6.5));
  float band = noise(vec2(at.x / 24.0 + own, slow * 5.0));
  return broad * 0.42 + narrow * 0.30 + band * 0.28;
}

vec3 bodyOf(vec2 at, Sheet sheet) {
  float air = airTime(sheet.top), down = sheet.down;
  float here = clumpsAt(at, air, sheet);
  float lit = here - clumpsAt(at + vec2(1.6, 0.0), air, sheet) + 0.7 * (here - clumpsAt(at, airTime(sheet.top + 2.0), sheet));
  float veil = smoothstep(0.24, 0.74, veilAt(at, air, sheet.rhythm * 40.0));
  vec3 back = mix(sheet.rock, fallTone(0.3 + 3.9 * veil), min(sheet.inner, sheet.side + 2.0) < 3.0 ? 1.0 : 0.62 + 0.28 * smoothstep(0.0, 7.0, sheet.side) - 0.14 * down);
  float body = here - 0.325 - 0.03 * down;
  if (body < 0.0) return back;
  float level = 2.6 + body * 7.6 + lit * 8.0 - 0.5 * down;
  vec3 color = fallTone(min(level, 6.9));
  if (body < 0.05) color = mix(back, color, 0.55);
  bool isTip = level > 7.3 && noise(at / 1.6 + vec2(0.0, -u_time * 9.0)) > 0.62;
  return isTip ? fallTone(8.0) : color;
}
`;

export { SURFACE_FALL_BODY };
