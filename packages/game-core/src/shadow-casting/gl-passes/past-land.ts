/* @layer bridge-wasm @kind data */
const PAST_LAND = `
const float DIMMEST = 0.6;
const float WIDEST_BLUR = 6.0;
const float DRIFT = 40.0;
const float STARTS_BEFORE = 9.0;

vec2 turnedBack(vec2 area, vec2 low, vec2 high) {
  vec2 past = max(vec2(0.0), max(low - area, area - high));
  vec2 away = smoothstep(vec2(-6.0), vec2(46.0), past) * DRIFT - smoothstep(-6.0, 46.0, 0.0) * DRIFT;
  area += vec2((noise(vec2(area.x / 52.0, 3.0)) - 0.35) * away.y, (noise(vec2(area.y / 52.0, 9.0)) - 0.35) * away.x);
  vec2 turned = mix(area, 2.0 * low - area, lessThan(area, low));
  return clamp(mix(turned, 2.0 * high - turned, greaterThan(turned, high)), low + 0.5, high - 0.5);
}

vec3 landAt(vec2 area) { return texelFetch(u_marks, ivec2(area.x, area.y + u_size.y), 0).rgb; }

vec3 artOfLand(vec2 area) {
  vec2 frame = area - u_view;
  uint layer = texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).r;
  return layer == 1u || layer == 2u ? artAt(frame) : landAt(area);
}

float farShare(vec2 past, vec2 low, vec2 high) {
  vec2 margin = max(vec2(1.0), max(low - u_view, u_view + u_frame - high));
  return clamp(max(past.x / margin.x, past.y / margin.y), 0.0, 1.0);
}

float pastEdge(vec2 area, vec2 low, vec2 high) {
  vec2 before = mix(vec2(-1e3), low - area, greaterThan(low - u_view, vec2(0.5)));
  vec2 after = mix(vec2(-1e3), area - high, greaterThan(u_view + u_frame - high, vec2(0.5)));
  return max(max(before.x, before.y), max(after.x, after.y));
}

float inBlur(uvec2 mask, float edge) {
  bool isPlain = mask.r == 6u && (mask.g == 0u || u_castLight[int(mask.g)].a <= 0.5);
  return isPlain ? 1.0 - smoothstep(-STARTS_BEFORE - 18.0, -STARTS_BEFORE, edge) : 1.0;
}

float dimmed(float share) { return mix(1.0, DIMMEST, share * share * (3.0 - 2.0 * share)); }

vec3 blurred(vec2 frame, vec3 sharp, float edge) {
  float radius = WIDEST_BLUR * smoothstep(-STARTS_BEFORE, 44.0, edge);
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int tap = 0; tap < 20; tap += 1) {
    float turn = float(tap) * 2.39996, reach = radius * sqrt((float(tap) + 0.5) / 20.0);
    vec4 there = texture(u_soft, clamp((frame + vec2(cos(turn), sin(turn)) * reach) / u_frame, 0.0, 1.0));
    sum += there.rgb;
    weight += there.a;
  }
  return weight > 1.0 ? mix(sharp, sum / weight, smoothstep(-STARTS_BEFORE, 3.0, edge)) : sharp;
}
`;

export { PAST_LAND };
