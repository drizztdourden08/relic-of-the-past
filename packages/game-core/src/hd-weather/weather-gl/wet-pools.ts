/* @layer bridge-wasm @kind data */
const WET_POOLS = `
uniform vec4 u_puddles[23];
uniform vec4 u_puddleRooms;
float wetHash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float wetNoise(vec2 at) {
  vec2 cell = floor(at);
  vec2 f = fract(at);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wetHash(cell), wetHash(cell + vec2(1.0, 0.0)), f.x), mix(wetHash(cell + vec2(0.0, 1.0)), wetHash(cell + vec2(1.0)), f.x), f.y);
}
float puddleSize(vec2 room) {
  vec2 at = room - u_puddleRooms.xy;
  if (any(lessThan(at, vec2(0.0))) || any(greaterThanEqual(at, u_puddleRooms.zw))) return 0.0;
  int number = int(at.y * u_puddleRooms.z + at.x), word = number / 12;
  uint size = (uint(u_puddles[word / 4][word % 4]) >> uint(number % 12 * 2)) & 3u;
  return size == 0u ? 0.0 : size == 1u ? 1.0 : size == 2u ? 0.7 : 0.48;
}
float puddleAt(vec2 world) {
  const vec2 ROOM = vec2(40.0, 28.0);
  vec2 cell = floor(world / ROOM);
  float nearest = 40.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down));
      float scale = puddleSize(beside);
      if (scale == 0.0) continue;
      vec2 middle = (beside + 0.2 + 0.6 * vec2(wetHash(beside + vec2(0.0, 5.0)), wetHash(beside + vec2(3.0, 0.0)))) * ROOM;
      float size = wetHash(beside + vec2(11.0, 1.0)), wide = 2.6 + 13.0 * size * size * size, flatness = 0.4 + 0.18 * wetHash(beside + vec2(1.0, 9.0));
      vec2 from = (world - middle) / scale, form = from + middle;
      float edge = (length(from / vec2(wide, wide * flatness)) - 1.0) * wide * 0.65;
      nearest = min(nearest, edge + 4.2 * (wetNoise(form / vec2(7.0, 4.8) + 3.0) - 0.5) + 1.6 * (wetNoise(form / vec2(2.8, 2.1) + 9.0) - 0.5));
    }
  }
  return nearest;
}
float bareAt(vec3 color) {
  float top = max(color.r, max(color.g, color.b));
  return 1.0 - smoothstep(-0.04, 0.1, (color.g - max(color.r, color.b)) / max(top, 0.04));
}
`;

const WET_SOIL = `
float soilAt(vec2 frame) {
  float bare = bareAt(artNear(frame)) + bareAt(artNear(frame + vec2(4.0, 1.0))) + bareAt(artNear(frame - vec2(4.0, 1.0)))
    + bareAt(artNear(frame + vec2(-1.0, 4.0))) + bareAt(artNear(frame + vec2(1.0, -4.0)));
  return smoothstep(0.45, 0.8, bare * 0.2);
}
vec3 damped(vec3 color, float soil, float wet) {
  vec3 rich = max(vec3(0.0), mix(vec3(dot(color, vec3(0.3, 0.55, 0.15))), color, 1.0 + 0.22 * wet));
  return rich * (1.0 - wet * mix(0.14, 0.42, soil));
}
vec3 withPuddle(vec3 damp, vec3 mirrored, vec2 world, float share) {
  if (share <= 0.0) return damp;
  float edge = puddleAt(world), pool = (1.0 - smoothstep(-1.6, 1.0, edge)) * share;
  float rim = (1.0 - smoothstep(0.0, 5.0, edge)) * share * (1.0 - pool);
  return mix(damp * (1.0 - 0.3 * rim), damp * 0.5 + mirrored, pool);
}
`;

export { WET_POOLS, WET_SOIL };
