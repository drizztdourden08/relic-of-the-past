/* @layer bridge-wasm @kind data */
const RAIN_LANDING = `
const float LANDING_CELL = 15.0;
const float LANDING_BEAT = 0.4;

float landHash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float landingBeat(vec2 cell, float time) { return time / LANDING_BEAT + landHash(cell + 3.0) * 7.0; }
bool isLanding(vec2 cell, float turn, float rain) { return landHash(cell + turn * 1.7) <= 0.55 * rain; }
vec2 landingSpot(vec2 cell, float turn) {
  return (cell + vec2(landHash(cell + turn), landHash(cell.yx + turn * 2.3)) * 0.42 + 0.29) * LANDING_CELL;
}
`;

const RAIN_PUSH = `
const float DROP_PUSH = 0.22;
const float DROP_RADIUS = 4.2;

float rainPush(vec2 world, vec3 rain) {
  vec2 cell = floor(world / LANDING_CELL);
  float beat = landingBeat(cell, rain.y);
  float turn = floor(beat);
  if ((beat - turn) * LANDING_BEAT >= rain.z || !isLanding(cell, turn, rain.x)) return 0.0;
  vec2 off = (world - landingSpot(cell, turn)) * vec2(1.0, 1.7) / DROP_RADIUS;
  return -DROP_PUSH * exp(-dot(off, off) * 1.6);
}
`;

export { RAIN_LANDING, RAIN_PUSH };
