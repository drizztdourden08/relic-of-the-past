/* @layer bridge-wasm @kind logic */
const SURFACE_WAVES = `
float ridge(vec2 at) { return 1.0 - abs(noise(at) * 2.0 - 1.0); }

float lakeSwell(vec2 at) {
  vec2 bent = at + 7.0 * vec2(noise(at / 31.0 + u_time * 0.06), noise(at / 27.0 - u_time * 0.05));
  float wide = noise(turned(bent, 0.22) / vec2(66.0, 21.0) + u_time * vec2(0.035, 0.075));
  float mid = noise(turned(bent, -0.28) / vec2(34.0, 10.0) + u_time * vec2(-0.05, 0.12));
  float fine = noise(turned(bent, 0.1) / vec2(15.0, 4.6) + u_time * vec2(0.07, -0.13));
  return wide * 0.46 + mid * 0.36 + fine * 0.18;
}

float riverSwell(vec2 at) {
  vec2 bent = at + 5.0 * vec2(noise(at / 19.0 + u_time * 0.2), noise(at / 17.0 - u_time * 0.18));
  float wide = noise(turned(bent, 0.35) / vec2(34.0, 15.0) + u_time * vec2(0.12, -0.16));
  float mid = noise(turned(bent, -0.45) / vec2(17.0, 7.5) + u_time * vec2(-0.16, -0.24));
  float fine = noise(turned(bent, 0.15) / vec2(9.0, 4.0) + u_time * vec2(0.2, -0.34));
  return wide * 0.46 + mid * 0.36 + fine * 0.18;
}

float swell(vec2 at, float open) {
  if (open > 0.99) return lakeSwell(at);
  if (open < 0.01) return riverSwell(at);
  return mix(riverSwell(at), lakeSwell(at), open);
}

float net(vec2 at) {
  vec2 bent = at + 3.0 * vec2(noise(at / 9.0 + u_time * 0.2), noise(at / 9.0 + 40.0 - u_time * 0.17));
  float one = ridge(turned(bent, 0.5) / vec2(15.0, 10.0) + u_time * vec2(0.06, 0.045));
  float two = ridge(turned(bent, -0.6) / vec2(13.0, 9.0) - u_time * vec2(0.05, -0.06));
  return min(one, two);
}
`;

export { SURFACE_WAVES };
