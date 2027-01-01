/* @layer bridge-wasm @kind data */
import { FOOT_DROPS } from '../puddles/foot-drops-glsl';
import { RAIN_LANDING } from './rain-landing';

const WET_POOLS = `${RAIN_LANDING}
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

const WET_SOIL = `${FOOT_DROPS}
const vec3 PUDDLE_SKY = vec3(0.105, 0.165, 0.255);
const vec3 PUDDLE_RING = vec3(0.3, 0.36, 0.42);
uniform float u_wet;
uniform float u_pools;
uniform float u_drops;
uniform float u_wetTime;
uniform vec2 u_damp;
float soilAt(vec2 frame) {
  float bare = bareAt(artNear(frame)) + bareAt(artNear(frame + vec2(4.0, 1.0))) + bareAt(artNear(frame - vec2(4.0, 1.0)))
    + bareAt(artNear(frame + vec2(-1.0, 4.0))) + bareAt(artNear(frame + vec2(1.0, -4.0)));
  return smoothstep(0.45, 0.8, bare * 0.2);
}
vec3 damped(vec3 color, float soil, float open) {
  vec3 rich = max(vec3(0.0), mix(vec3(dot(color, vec3(0.3, 0.55, 0.15))), color, 1.0 + 0.22 * u_wet * open));
  return rich * (1.0 - open * mix(u_damp.x, u_damp.y, soil));
}
float ringOn(vec2 off, float reach) {
  const vec2 FLAT = vec2(1.0, 1.9);
  vec2 away = abs(off);
  bool isLast = length((away + vec2(1.0, 0.0)) * FLAT) >= reach || length((away + vec2(0.0, 1.0)) * FLAT) >= reach;
  return length(away * FLAT) < reach && isLast ? 1.0 : 0.0;
}
float ringsAt(vec2 at, float dry, vec2 more) {
  float found = 0.0;
  vec2 own = floor((at + more) / LANDING_CELL);
  for (int turn = 0; turn < 27; turn += 1) {
    vec2 cell = own + vec2(float(turn % 3), float(turn / 3 % 3)) - 1.0;
    float beat = landingBeat(cell, u_wetTime), landed = floor(beat) - float(turn / 9), age = (beat - landed) / 3.0;
    if (!isLanding(cell, landed, u_drops)) continue;
    vec2 spot = floor(landingSpot(cell, landed) - more) + 0.5;
    if (ringOn(at - spot, 1.6 + 5.4 * age) > 0.5 && puddleAt(spot) + dry < -1.0) found = max(found, 1.0 - age);
  }
  return found;
}
vec3 poolColor(vec3 damp, vec3 light, vec2 world) {
  if (u_pools <= 0.0) return damp;
  float dry = 8.0 * (1.0 - u_pools), edge = puddleAt(world) + dry, pool = 1.0 - smoothstep(-1.6, 1.0, edge);
  float rim = (1.0 - smoothstep(0.0, 5.0, edge)) * (1.0 - pool) * smoothstep(0.0, 0.4, u_pools);
  if (pool <= 0.0) return damp * (1.0 - 0.3 * rim);
  vec2 at = floor(world) + 0.5;
  float sky = smoothstep(0.4, 0.75, wetNoise(vec2(at.x / 9.0, at.y / 2.6) + 5.0)) * smoothstep(0.5, -2.5, edge);
  vec3 mirrored = min(light * (1.0 + 1.1 * max(vec3(0.0), 1.0 - light)), vec3(1.2));
  vec3 water = damp * 0.36 + mirrored * PUDDLE_SKY * (0.55 + 0.75 * sky);
  if (u_drops > 0.0 && edge < -0.5) water += mirrored * PUDDLE_RING * max(ringsAt(at, dry, vec2(0.0)), ringsAt(at, dry, vec2(607.0, 1206.0)));
  return mix(damp * (1.0 - 0.3 * rim), water, pool);
}
vec3 withPuddle(vec3 damp, vec3 light, vec2 world) {
  vec3 ground = poolColor(damp, light, world);
  return mix(ground, min(light, vec3(1.0)) * vec3(0.54, 0.75, 0.90), footDropsAt(world));
}
`;

export { WET_POOLS, WET_SOIL };
