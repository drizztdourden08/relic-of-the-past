/* @layer bridge-wasm @kind logic */
const SURFACE_FALLS = `
vec3 fallingWater(vec2 area) {
  vec2 at = area + u_home;
  float bow = noise(vec2(at.x / 9.0, 3.0)) * 9.0;
  float thick = noise(vec2(at.x / 5.0 + 0.6 * noise(at / 14.0), (at.y + bow) / 21.0 - u_time * 2.0));
  float thin = noise(vec2(at.x / 1.9, (at.y + bow) / 13.0 - u_time * 3.0));
  float body = floor((thick * 0.62 + thin * 0.38) * 9.0 - 0.6);
  if (body < 3.0) return tone(1);
  if (body < 4.0) return mix(tone(1), tone(2), 0.6);
  if (body < 5.0) return tone(2);
  return body < 6.0 ? tone(4) : tone(3);
}

vec3 spray(vec3 color, vec2 area, float fall) {
  vec2 at = area + u_home;
  float above = 0.0;
  for (int far = 3; far <= 15; far += 3) {
    above = max(above, texture(u_field, (area - vec2(0.0, float(far))) / u_size).a * (1.0 - float(far) / 17.0));
  }
  float below = texture(u_field, (area + vec2(0.0, 5.0)) / u_size).a;
  float churn = noise(at / vec2(4.0, 3.0) + vec2(0.0, -u_time * 1.5)) * 0.6 + noise(at / 2.0 + vec2(u_time, u_time * 0.6)) * 0.4;
  float landing = above * (1.0 - fall) + fall * (1.0 - below);
  float white = step(0.78, churn + landing * 0.5) * step(0.05, landing);
  float lip = below * (1.0 - fall) * step(0.42, churn);
  return mix(color, tone(3), max(white, lip * 0.8));
}
`;

export { SURFACE_FALLS };
