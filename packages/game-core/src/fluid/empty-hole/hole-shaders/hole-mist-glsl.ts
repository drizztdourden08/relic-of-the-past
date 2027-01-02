/* @layer bridge-wasm @kind config */
const holeMistGlsl = `
const float FAR_SHARE = 0.06, NEAR_SHARE = 0.03, BELOW_SIZE = 0.84;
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
  float block = floor((at.x + 2.0) / 5.0), sunk = far.y + floor(chance(ivec2(int(block), 0), 3) * 7.0);
  float tone = floor(clamp(1.0 - sunk / 32.0, 0.0, 1.0) * 5.0 + 0.5) / 5.0;
  int ink = int(texelFetch(u_wall, ivec2(at.x, far.y + 3.0) & 15, 0).r);
  return texelFetch(u_palette, ivec2(ink, 0), 0).rgb * tone * 0.72;
}
vec3 mistColor(float tone) {
  return tone < 1.0 ? vec3(0.0) : tone < 2.0 ? u_mist[0] * u_bright : tone < 3.0 ? u_mist[1] * u_bright : u_mist[2] * u_bright;
}
vec3 inkBelow(ivec2 place) {
  return texelFetch(u_below, clamp(place, ivec2(0), textureSize(u_below, 0) - 1), 0).rgb;
}
vec3 softBelow(vec2 place) {
  vec2 part = fract(place - 0.5);
  ivec2 cell = ivec2(floor(place - 0.5));
  return mix(mix(inkBelow(cell), inkBelow(cell + ivec2(1, 0)), part.x), mix(inkBelow(cell + ivec2(0, 1)), inkBelow(cell + 1), part.x), part.y);
}
vec3 belowAt(vec2 at, vec2 far, vec3 wall) {
  vec2 middle = u_corner + vec2(textureSize(u_mask, 0)) * 0.5, place = middle + (at + 0.5 - middle) / BELOW_SIZE - u_below_at;
  vec3 floor_ = softBelow(place), around = vec3(0.0);
  for (int i = 0; i < 9; i += 1) around += inkBelow(ivec2(place) + ivec2(i % 3 - 1, i / 3 - 1) * 11) / 9.0;
  float grain = gridAt(at), rim = smoothstep(1.0, 8.0, far.x + grain * 2.0), top = smoothstep(9.0, 25.0, far.y + grain * 3.0);
  float depth = floor(rim * top * 6.0 + 0.5) / 6.0, cloud = floor(drift(at / vec2(34.0, 22.0) + vec2(u_step * 0.008, 0.0), 53) * 4.0 + grain + 0.5) / 4.0;
  vec3 air = (around * 1.5 + vec3(0.06, 0.065, 0.085)) * u_bright, pale = around + (floor_ - around) * 1.7;
  vec3 seen = mix(pale * 1.05, air, 0.24 + 0.12 * cloud);
  return max(seen * mix(0.13, 0.76, depth), wall);
}
vec3 deepAt(vec2 at, vec2 far) {
  vec2 low = at - floor(u_camera * FAR_SHARE), high = at - floor(u_camera * NEAR_SHARE);
  vec3 wall = wallAt(at, far);
  if (u_hasBelow > 0.5) return belowAt(at, far, wall);
  float frayed = far.x + (drift(at / 11.0, 47) - 0.5) * 15.0, open = smoothstep(3.0, 20.0, frayed), grain = gridAt(at) * 0.55;
  float deep = wispAt(low, u_step, 11) * open * 3.4 - 0.35, near = wispAt(high + 200.0, u_step * 1.8, 29) * open * 4.2 - 1.45;
  vec3 color = mistColor(floor(max(min(deep, 2.4), near) + grain));
  vec4 life = lifeAt(low, high, open);
  color = mix(color, life.rgb * u_bright, life.a);
  return max(color, wall);
}
`;

export { holeMistGlsl };
