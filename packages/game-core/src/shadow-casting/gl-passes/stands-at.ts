/* @layer bridge-wasm @kind data */
const STANDS_AT = `
vec3 standsAt(vec2 area, vec4 surface) {
  if (surface.x >= 0.0) return vec3(area.x, area.y + surface.x, surface.y);
  return vec3(area - surface.zw / max(length(surface.zw), 0.01) * surface.x, surface.y);
}
`;

export { STANDS_AT };
