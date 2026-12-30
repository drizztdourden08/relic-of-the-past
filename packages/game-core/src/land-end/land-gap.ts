/* @layer bridge-wasm @kind data */
const LAND_GAP = `
uniform vec4 u_drawn;
uniform float u_shores;
bool isPast(vec2 frame) {
  if (any(lessThan(frame, u_drawn.xy)) || any(greaterThanEqual(frame, u_drawn.zw))) return true;
  return u_shores > 1.5 && texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).r == 5u;
}
`;

export { LAND_GAP };
