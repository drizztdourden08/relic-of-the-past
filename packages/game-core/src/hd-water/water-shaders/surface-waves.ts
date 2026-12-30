/* @layer bridge-wasm @kind logic */
const SURFACE_WAVES = `
float ridge(vec2 at) { return 1.0 - abs(noise(at) * 2.0 - 1.0); }

float swell(vec2 at) {
  vec2 bent = at + 5.0 * vec2(noise(at / 21.0 + u_time * 0.13), noise(at / 17.0 - u_time * 0.11));
  float wide = noise(turned(bent, 0.35) / vec2(40.0, 20.0) + u_time * vec2(0.09, 0.06));
  float mid = noise(turned(bent, -0.45) / vec2(19.0, 9.5) + u_time * vec2(-0.12, 0.10));
  float fine = noise(turned(bent, 0.15) / vec2(10.0, 5.0) + u_time * vec2(0.16, -0.21));
  return wide * 0.52 + mid * 0.34 + fine * 0.14;
}

float net(vec2 at) {
  vec2 bent = at + 3.0 * vec2(noise(at / 9.0 + u_time * 0.3), noise(at / 9.0 + 40.0 - u_time * 0.26));
  float one = ridge(turned(bent, 0.5) / vec2(13.0, 9.0) + u_time * vec2(0.10, 0.07));
  float two = ridge(turned(bent, -0.6) / vec2(11.0, 8.0) - u_time * vec2(0.08, -0.09));
  return min(one, two);
}
`;

export { SURFACE_WAVES };
