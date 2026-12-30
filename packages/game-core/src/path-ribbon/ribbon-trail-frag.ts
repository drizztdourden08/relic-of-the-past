/* @layer bridge-wasm @kind data */
const RIBBON_TRAIL_FRAG = `
uniform float u_grain, u_trail;
float trail(float s, float t, float T) {
  if (u_trail == 0.0) return 0.0;
  float away = t * sign(u_trail), light = 0.62 * exp(-t * t / 7.0);
  if (away <= 0.0) return light;
  float row = floor(s / 1.7);
  for (int nth = 0; nth < 3; nth++) {
    float n = row * 3.0 + float(nth), at = T * (0.7 + 0.9 * hash(n + 1.3)) + hash(n + 7.1), life = fract(at), turn = floor(at);
    vec2 d = abs(vec2(s, away) - vec2((row + hash(n + turn + 2.0)) * 1.7, 0.8 + life * (6.0 + 8.0 * hash(n + turn * 1.9))));
    if (max(d.x, d.y) < 0.32 - 0.16 * life) light = max(light, (1.0 - life) * (0.55 + 0.45 * hash(n + turn + 4.0)));
  }
  return light;
}
`;

export { RIBBON_TRAIL_FRAG };
