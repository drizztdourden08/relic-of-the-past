/* @layer bridge-wasm @kind data */
const WIND_STIR = `
uniform float u_seconds;

ivec2 stirred(ivec2 world, ivec2 cell, float reach) {
  vec3 air = windAt(vec2(world));
  float speed = length(air.xy), turn = sin(u_seconds * (3.4 + chance(cell, 81) * 2.2) + chance(cell, 82) * 6.283);
  return ivec2(round(u_windWay * min(reach, speed * (1.1 + 0.9 * turn))));
}
`;

export { WIND_STIR };
