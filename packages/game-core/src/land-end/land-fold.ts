/* @layer bridge-wasm @kind data */
const LAND_FOLD = `
const float DIMMEST = 0.6;
const float WIDEST_BLUR = 30.0;
const float DRIFT = 26.0;
const float STRIP = 32.0;
const float LONGEST_SMEAR = 66.0;

float foldHash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float foldWave(float at, float row) {
  float cell = floor(at), f = at - cell;
  return mix(foldHash(vec2(cell, row)), foldHash(vec2(cell + 1.0, row)), f * f * (3.0 - 2.0 * f));
}

vec2 turnedBack(vec2 area, vec2 low, vec2 high) {
  vec2 past = max(vec2(0.0), max(low - area, area - high));
  vec2 away = smoothstep(vec2(-6.0), vec2(46.0), past) * DRIFT - smoothstep(-6.0, 46.0, 0.0) * DRIFT;
  area += vec2((foldWave(area.x / 52.0, 3.0) - 0.35) * away.y, (foldWave(area.y / 52.0, 9.0) - 0.35) * away.x);
  vec2 deep = STRIP - abs(mod(past, 2.0 * STRIP) - STRIP);
  vec2 turned = mix(area, low + deep, lessThan(area, low));
  return clamp(mix(turned, high - deep, greaterThan(turned, high)), low + 0.5, high - 0.5);
}

float farShare(vec2 past, vec2 margin) {
  vec2 share = past / max(vec2(1.0), margin);
  return clamp(max(share.x, share.y), 0.0, 1.0);
}

float blurAt(float past) { return WIDEST_BLUR * smoothstep(-9.0, 90.0, past); }

vec2 alongBorder(vec2 past, float tap) {
  vec2 beside = past.yx / max(past.x + past.y, 0.01);
  float far = max(past.x, past.y), step = fract((tap + 0.5) * 0.61803) * 2.0 - 1.0;
  return beside * step * (0.35 + 0.65 * abs(step)) * LONGEST_SMEAR * smoothstep(3.0, 44.0, far);
}

float dimmed(float share) { return mix(1.0, DIMMEST, share * share * (3.0 - 2.0 * share)); }
`;

export { LAND_FOLD };
