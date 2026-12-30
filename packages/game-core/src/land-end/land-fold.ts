/* @layer bridge-wasm @kind data */
const LAND_FOLD = `
const float DIMMEST = 0.6;
const float WIDEST_BLUR = 6.0;
const float DRIFT = 40.0;

vec2 turnedBack(vec2 area, vec2 low, vec2 high) {
  vec2 past = max(vec2(0.0), max(low - area, area - high));
  vec2 away = smoothstep(vec2(-6.0), vec2(46.0), past) * DRIFT - smoothstep(-6.0, 46.0, 0.0) * DRIFT;
  area += vec2((noise(vec2(area.x / 52.0, 3.0)) - 0.35) * away.y, (noise(vec2(area.y / 52.0, 9.0)) - 0.35) * away.x);
  vec2 turned = mix(area, 2.0 * low - area, lessThan(area, low));
  return clamp(mix(turned, 2.0 * high - turned, greaterThan(turned, high)), low + 0.5, high - 0.5);
}

float farShare(vec2 past, vec2 margin) {
  vec2 share = past / max(vec2(1.0), margin);
  return clamp(max(share.x, share.y), 0.0, 1.0);
}

float dimmed(float share) { return mix(1.0, DIMMEST, share * share * (3.0 - 2.0 * share)); }
`;

export { LAND_FOLD };
