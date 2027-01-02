/* @layer bridge-wasm @kind config */
const holeMistGlsl = `
const float FAR_SHARE = 0.06, NEAR_SHARE = 0.03;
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
vec3 belowAt(vec2 at, vec2 far, vec3 wall) {
  ivec2 place = ivec2(at - u_below_at);
  ivec2 size = textureSize(u_below, 0);
  vec3 floor_ = place == clamp(place, ivec2(0), size - 1) ? texelFetch(u_below, place, 0).rgb : vec3(0.0);
  if (far.y < 14.0) return wall;
  float grey = dot(floor_, vec3(0.3, 0.59, 0.11)), sunk = floor(clamp((far.y - 14.0) / 20.0, 0.0, 1.0) * 6.0 + gridAt(at) * 0.8 + 0.5) / 6.0;
  float cloud = floor(drift(at / vec2(46.0, 27.0) + vec2(u_step * 0.016, 0.0), 53) * 5.0 + gridAt(at) + 0.5) / 5.0;
  vec3 pale = mix(floor_, vec3(grey), 0.25), air = mix(mix(u_mist[2] * 1.25, vec3(0.34, 0.37, 0.46), 0.3) * u_bright, floor_, 0.3);
  vec3 seen = mix(pale * 0.7, air, 0.2 + 0.14 * cloud);
  return max(seen * mix(0.4, 1.0, sunk) * (far.x < 3.0 ? 0.5 : far.x < 6.0 ? 0.75 : 1.0), wall);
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
