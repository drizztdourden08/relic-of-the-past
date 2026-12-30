/* @layer bridge-wasm @kind data */
const LAND_PAST = `
uniform vec4 u_drawn;
bool isPast(vec2 frame) { return any(lessThan(frame, u_drawn.xy)) || any(greaterThanEqual(frame, u_drawn.zw)); }

vec2 folded(vec2 area, vec2 size) {
  vec2 turned = abs(area);
  return clamp(mix(turned, 2.0 * size - turned, greaterThan(turned, size)), vec2(0.5), size - 0.5);
}
`;

export { LAND_PAST };
