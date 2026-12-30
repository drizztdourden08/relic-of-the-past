/* @layer bridge-wasm @kind data */
const CLOUD_SHADE = `
uniform float u_clouds;
uniform float u_gloom;

float cloudField(vec2 at) {
  return noise(at) * 0.56 + noise(at * 2.13 + 3.7) * 0.28 + noise(at * 4.4 + 9.1) * 0.16;
}

float cloudShade(vec2 world) {
  vec2 at = (world - u_drift * 1.5) / vec2(260.0, 190.0);
  at += 0.34 * vec2(noise(at * 1.4 + u_time * 0.013), noise(at.yx * 1.4 - u_time * 0.011));
  vec2 wide = (world - u_drift * 0.8) / 1350.0 + u_time * 0.0016;
  float spell = noise(wide + 3.3) * 0.72 + noise(wide * 2.7 + 11.0) * 0.28;
  float amount = smoothstep(0.38 - 0.08 * u_gloom, 0.56, spell);
  return smoothstep(0.45 - 0.03 * u_gloom, 0.63, cloudField(at)) * amount * u_clouds;
}
`;

export { CLOUD_SHADE };
