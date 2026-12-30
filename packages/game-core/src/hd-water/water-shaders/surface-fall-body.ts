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

vec3 bodyOf(vec2 at, Sheet sheet) {
  float air = airTime(sheet.top), down = sheet.down;
  float here = clumpAt(at, air, sheet.rhythm, down);
  float lit = here - clumpAt(at + vec2(1.6, 0.0), air, sheet.rhythm, down) + 0.7 * (here - clumpAt(at, airTime(sheet.top + 2.0), sheet.rhythm, down));
  float slow = air - u_time * 0.72, own = sheet.rhythm * 40.0;
  float veil = noise(vec2(at.x / 9.0 + own, slow * 2.6)) * 0.55 + noise(vec2(at.x / 3.4 + own + 2.0 * noise(vec2(slow * 3.0, own)), slow * 6.0)) * 0.45;
  vec3 back = mix(sheet.rock, fallTone(0.2 + 4.2 * veil), 0.62 + 0.28 * smoothstep(0.0, 7.0, sheet.side) - 0.14 * down);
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
