/* @layer bridge-wasm @kind data */
const RIBBON_TRAIL_FRAG = `
uniform float u_grain, u_trail;
vec2 braid(float s, float t, float T) {
  vec2 found = vec2(0.0);
  float nearest = -1.0;
  for (int nth = 0; nth < 3; nth++) {
    float n = float(nth), turn = s * 0.2 - T * 2.6 + n * 2.0944, near = 0.5 + 0.5 * cos(turn), wide = mix(0.5, 1.0, near);
    float away = abs(t - 3.4 * sin(turn) - 0.7 * sin(s * 0.09 + T));
    if (away > wide + 0.4 || near < nearest) continue;
    nearest = near;
    float run = 0.6 + 0.4 * soft(s * 0.35 - T * 4.0 + n * 9.0);
    found = away > wide ? vec2(0.0, 1.0) : vec2((away < wide * 0.42 ? 1.0 : 0.6) * mix(0.5, 1.0, near) * run, 0.0);
  }
  return found;
}
float trail(float s, float t, float T) {
  if (u_trail == 0.0) return 0.0;
  float away = t * sign(u_trail), light = 0.3 * exp(-t * t / 9.0);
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
