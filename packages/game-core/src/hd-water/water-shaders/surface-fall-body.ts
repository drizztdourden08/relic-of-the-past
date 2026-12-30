/* @layer bridge-wasm @kind data */
const SURFACE_FALL_BODY = `
float sheetHigh(vec2 at, float air) {
  float back = noise(vec2(at.x / 8.5 + 0.7 * noise(vec2(at.x / 19.0, air * 2.0 - u_time * 1.4)), (air - u_time * 0.82) * 3.4));
  float middle = noise(vec2(at.x / 4.1 + 7.3, (air - u_time) * 5.2));
  float front = noise(vec2(at.x / 1.7 + 19.1, (air - u_time * 1.2) * 6.4));
  return back * 0.50 + middle * 0.32 + front * 0.18;
}

vec3 bodyOf(vec2 at, Sheet sheet) {
  float air = airTime(sheet.top), high = sheetHigh(at, air);
  float beside = sheetHigh(at + vec2(1.5, 0.0), air), below = sheetHigh(at, airTime(sheet.top + 2.5));
  float light = (high - beside) * 11.0 + (high - below) * 5.0;
  float round = smoothstep(0.0, 9.0, sheet.side);
  float level = 1.0 + high * 5.6 + light + 0.9 * round - 0.9 * sheet.down;
  float thread = noise(vec2(at.x / 1.15 + 3.0, (air - u_time * 1.3) * 5.0)), broken = noise(vec2(at.x / 3.0, (air - u_time * 1.3) * 11.0));
  if (thread > 0.74 && broken > 0.18 + 0.42 * sheet.down) level = max(level, 6.2 + 2.2 * smoothstep(0.74, 0.92, thread));
  vec3 color = waterStep(level);
  float thin = smoothstep(0.42, 0.24, high + 0.10 * round) * (0.35 + 0.65 * sheet.down);
  return mix(color, sheet.rock, inSteps(thin * 0.75, 0.0));
}
`;

export { SURFACE_FALL_BODY };
