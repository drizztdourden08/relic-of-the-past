/* @layer bridge-wasm @kind data */
const CLOUD_SHADE = `
uniform float u_clouds;
uniform float u_gloom;

float cloudShade(vec2 world) {
  vec2 at = (world - u_drift * 0.9) / vec2(1150.0, 820.0);
  vec2 bent = vec2(at.x * 0.8 - at.y * 0.6, at.x * 0.6 + at.y * 0.8);
  float field = noise(at + vec2(0.3, 0.6)) * 0.72 + noise(bent * 2.1 + vec2(4.0, 9.0)) * 0.22 + noise(at * 4.7 + vec2(1.0, 2.0)) * 0.06;
  return smoothstep(0.36 - 0.03 * u_gloom, 0.66, field) * u_clouds;
}
`;

export { CLOUD_SHADE };
