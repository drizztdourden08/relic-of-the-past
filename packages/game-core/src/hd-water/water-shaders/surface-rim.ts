/* @layer bridge-wasm @kind data */
const SURFACE_RIM = `
float roundShore(vec2 area, float shore) {
  if (shore > 9.0) return shore;
  float sum = shore;
  for (int at = 0; at < 8; at += 1) {
    float turn = float(at) * 0.7854;
    sum += shoreOf(texture(u_field, (area + 4.0 * vec2(cos(turn), sin(turn))) / u_size));
  }
  return max(sum / 9.0, shore - 0.7);
}

vec3 edged(vec3 color, vec2 area, vec4 field) {
  vec2 at = area + u_home;
  float shore = shoreOf(field), bank = bankOf(field);
  color *= 1.0 - 0.24 * inSteps(1.0 - smoothstep(0.0, 4.5, shore), 0.0);
  float line = roundShore(area, shore) - clamp(g_push.x, -0.3, 0.6) * 4.0;
  float lap = sin(u_time * 0.9 + noise(at / 26.0) * 9.0) * 0.5 + 0.5;
  float ragged = noise(at / 4.0 + vec2(u_time * 0.22, -u_time * 0.16)) - 0.5;
  float wide = mix(0.35, 0.8, bank) + mix(0.7, 1.2, bank) * lap + ragged * mix(1.3, 1.7, bank);
  float broken = mix(step(0.36, noise(at / 5.5 - u_time * 0.14)), 1.0, bank);
  color = mix(color, tone(3), step(line, max(wide, 0.7 * bank)) * broken * mix(0.62, 1.0, bank) * mix(1.0, 0.7, u_room));
  float second = 3.4 + 2.6 * lap + ragged * 2.0;
  float trail = step(abs(line - second), 0.55) * step(0.48, noise(at / 6.0 - u_time * 0.12));
  return mix(color, mix(tone(2), tone(3), 0.3), trail * mix(0.5, 0.85, bank));
}
`;

export { SURFACE_RIM };
