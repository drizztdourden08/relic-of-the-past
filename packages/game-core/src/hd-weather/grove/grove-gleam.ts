/* @layer bridge-wasm @kind data */
const GROVE_GLEAM = `
const float GLEAM_EVERY_S = 4.6;

vec3 withGleam(vec3 color, vec2 world, uint layer, vec3 sun) {
  float run = fract(u_time / GLEAM_EVERY_S) * 5.0;
  vec2 blade = floor(world) - floor(u_sword.xy), tip = blade - vec2(0.0, 6.0);
  float line = blade.y - (run * 34.0 - 14.0);
  if (layer == 6u && abs(blade.x) < 4.0 && abs(blade.y) < 13.0) color += sun * (0.12 + 0.95 * exp(-line * line / 9.0)) * u_open;
  float arm = u_gleam > 1.5 ? floor(max(0.0, 1.0 - abs(run - 0.92) / 0.42) * 5.0 + 0.5) : 0.0;
  bool isStar = (tip.x == 0.0 && abs(tip.y) <= arm) || (tip.y == 0.0 && abs(tip.x) <= arm);
  return isStar && arm > 0.0 ? mix(color, vec3(1.0, 0.99, 0.92), (0.95 - 0.13 * (abs(tip.x) + abs(tip.y))) * u_open) : color;
}
`;

export { GROVE_GLEAM };
