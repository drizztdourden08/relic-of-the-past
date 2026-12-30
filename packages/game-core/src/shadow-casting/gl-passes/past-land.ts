/* @layer bridge-wasm @kind data */
const PAST_LAND = `
const float DEEPEST = 0.1;
const float SINKS_OVER = 95.0;

vec2 turnedBack(vec2 area, vec2 low, vec2 high) {
  vec2 turned = mix(area, 2.0 * low - area, lessThan(area, low));
  return clamp(mix(turned, 2.0 * high - turned, greaterThan(turned, high)), low + 0.5, high - 0.5);
}

vec3 landAt(vec2 area) { return texelFetch(u_marks, ivec2(area.x, area.y + u_size.y), 0).rgb; }

vec3 artOfLand(vec2 area) {
  vec2 frame = area - u_view;
  uint layer = texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).r;
  return layer == 1u || layer == 2u ? artAt(frame) : landAt(area);
}

float sunken(vec2 past) { return mix(1.0, DEEPEST, smoothstep(0.0, SINKS_OVER, max(past.x, past.y))); }
`;

export { PAST_LAND };
