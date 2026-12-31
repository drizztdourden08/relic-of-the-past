/* @layer bridge-wasm @kind config */
const holeMistGlsl = `
const float FAR_SHARE = 0.45, NEAR_SHARE = 0.72;
float wispAt(vec2 at, float time, int salt) {
  vec2 bend = vec2(drift(at / vec2(41.0, 23.0) + time * 0.011, salt), drift(at / vec2(29.0, 31.0) - time * 0.013, salt + 3)) * 2.0 - 1.0;
  vec2 p = at + bend * vec2(17.0, 9.0) + vec2(time * 0.42, 0.0);
  float ridge = 1.0 - abs(drift(p / vec2(38.0, 9.0), salt + 5) * 2.0 - 1.0);
  float thin = 1.0 - abs(drift(p / vec2(17.0, 5.0) + 31.0, salt + 9) * 2.0 - 1.0);
  float body = drift(p / vec2(52.0, 30.0) + 7.0, salt + 1);
  return ridge * ridge * 0.5 + thin * thin * 0.22 + body * 0.42;
}
float gridAt(vec2 at) {
  ivec2 q = ivec2(at) & 3;
  int even = (q.x ^ q.y) & 1, half_ = ((q.x >> 1) ^ (q.y >> 1)) & 1;
  return (float(even * 2 + half_) + 0.5) / 4.0 - 0.5;
}
vec3 wallAt(vec2 at, vec2 far) {
  float row = floor((far.y - 1.0) / 4.0), stone = floor((at.x + mod(row, 2.0) * 4.0) / 8.0);
  float sunk = far.y + floor(chance(ivec2(stone, row), 3) * 6.0);
  bool seam = mod(far.y - 1.0, 4.0) < 1.0 || mod(at.x + mod(row, 2.0) * 4.0, 8.0) < 1.0;
  float light = clamp(1.0 - sunk / 27.0, 0.0, 1.0);
  return seam ? vec3(0.0) : u_wall * floor(light * light * 5.0 + 0.5) * 0.11;
}
vec3 mistColor(float tone) {
  return tone < 1.0 ? vec3(0.0) : tone < 2.0 ? u_mist[0] : tone < 3.0 ? u_mist[1] : u_mist[2];
}
vec3 deepAt(vec2 at, vec2 far) {
  vec2 seen = at - u_camera, low = seen + floor(u_camera * FAR_SHARE), high = seen + floor(u_camera * NEAR_SHARE);
  float frayed = far.x + (drift(low / 11.0, 47) - 0.5) * 15.0, open = smoothstep(3.0, 20.0, frayed), grain = gridAt(at) * 0.55;
  float deep = wispAt(low, u_step, 11) * open * 3.4 - 0.35, near = wispAt(high + 200.0, u_step * 1.8, 29) * open * 4.2 - 1.45;
  vec3 color = mistColor(floor(max(min(deep, 2.4), near) + grain));
  vec4 life = lifeAt(low, high, open);
  color = mix(color, life.rgb, life.a);
  return max(color, wallAt(at, far));
}
`;

export { holeMistGlsl };
