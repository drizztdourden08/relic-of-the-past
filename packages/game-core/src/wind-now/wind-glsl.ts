/* @layer bridge-wasm @kind data */
const WIND_GLSL = `
uniform vec2 u_windWay;
uniform vec2 u_windMiddle;
uniform vec3 u_windPhase;
uniform vec3 u_windSize;

vec3 windAt(vec2 world) {
  vec2 away = world - u_windMiddle;
  float side = world.y * u_windWay.x - world.x * u_windWay.y;
  float along = (dot(away, u_windWay) + 24.0 * sin(side / 83.0) + 11.0 * sin(side / 34.0 + 1.3)) / u_windSize.x;
  vec3 waves = sin(6.283185 * (u_windPhase - along * vec3(1.0, 0.62, 2.7)));
  float wave = pow(max(0.0, 0.5 + 0.5 * dot(waves, vec3(0.80, 0.13, 0.07))), 1.6);
  return vec3(u_windWay * u_windSize.y * (0.06 + 0.94 * wave), wave);
}
`;

export { WIND_GLSL };
