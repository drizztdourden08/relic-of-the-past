/* @layer bridge-wasm @kind data */
const CLOUD_SHADE = `
uniform float u_clouds;
uniform float u_gloom;
uniform float u_deep;

float cloudShade(vec2 world) {
  vec2 at = (world - u_drift * 2.3) / vec2(230.0, 165.0);
  vec2 bent = vec2(at.x * 0.8 - at.y * 0.6, at.x * 0.6 + at.y * 0.8);
  float field = noise(at + vec2(0.3, 0.6)) * 0.88 + noise(bent * 1.9 + vec2(4.0, 9.0)) * 0.12;
  return smoothstep(0.38 - 0.03 * u_gloom, 0.7, field) * u_clouds;
}
`;

export { CLOUD_SHADE };
