/* @layer bridge-wasm @kind data */
const GROUND_KIND = `
uniform highp usampler2D u_ground;
uniform vec4 u_groundPlace;
uniform float u_waves;
const uint WATER = 1u;
const uint UPRIGHT = 2u;

bool onLand(vec2 world) {
  vec2 area = world - u_groundPlace.xy;
  return all(greaterThanEqual(area, vec2(0.0))) && all(lessThan(area, u_groundPlace.zw));
}

uint groundKind(vec2 world) {
  return onLand(world) ? texelFetch(u_ground, ivec2((world - u_groundPlace.xy) / 8.0), 0).r : 0u;
}
`;

export { GROUND_KIND };
