/* @layer bridge-wasm @kind data */
const WET_POOLS = `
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
float puddleAt(vec2 world) {
  const vec2 ROOM = vec2(40.0, 28.0);
  vec2 cell = floor(world / ROOM);
  float nearest = 40.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down));
      if (wetHash(beside + vec2(7.0, 2.0)) > 0.36) continue;
      vec2 middle = (beside + 0.2 + 0.6 * vec2(wetHash(beside + vec2(0.0, 5.0)), wetHash(beside + vec2(3.0, 0.0)))) * ROOM;
      float size = wetHash(beside + vec2(11.0, 1.0)), wide = 2.6 + 13.0 * size * size * size, flatness = 0.4 + 0.18 * wetHash(beside + vec2(1.0, 9.0));
      nearest = min(nearest, (length((world - middle) / vec2(wide, wide * flatness)) - 1.0) * wide * 0.65);
    }
  }
  return nearest + 4.2 * (wetNoise(world / vec2(7.0, 4.8) + 3.0) - 0.5) + 1.6 * (wetNoise(world / vec2(2.8, 2.1) + 9.0) - 0.5);
}
float poolAt(vec2 world) { return 1.0 - smoothstep(-1.6, 1.0, puddleAt(world)); }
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
  return mix(damp * (1.0 - 0.3 * rim), damp * 0.56 + mirrored, pool);
}
`;

export { WET_POOLS, WET_SOIL };
