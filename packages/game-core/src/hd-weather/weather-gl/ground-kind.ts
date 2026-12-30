/* @layer bridge-wasm @kind data */
const GROUND_KIND = `
uniform highp usampler2D u_ground;
uniform vec4 u_groundPlace;
uniform float u_waves;
const uint WATER = 1u;
const uint UPRIGHT = 2u;

uint groundKind(vec2 world) {
  vec2 area = world - u_groundPlace.xy;
  if (any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_groundPlace.zw))) return 0u;
  return texelFetch(u_ground, ivec2(area / 8.0), 0).r;
}
`;

export { GROUND_KIND };
