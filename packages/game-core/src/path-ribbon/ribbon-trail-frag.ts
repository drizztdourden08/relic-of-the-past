/* @layer bridge-wasm @kind data */
const RIBBON_TRAIL_FRAG = `
uniform float u_trail;
vec2 braid(float s, float t, float T) {
  vec2 found = vec2(0.0);
  float nearest = -1.0, run = 0.5 * soft(s * 0.05 - T * 1.5) + 0.5 * (1.0 - smoothstep(0.02, 0.17, abs(fract((s - T * 34.0) / 96.0) - 0.5)));
  for (int nth = 0; nth < 3; nth++) {
    vec3 way = nth == 0 ? vec3(0.17, 1.15, 3.2) : nth == 1 ? vec3(0.141, 0.9, 3.45) : vec3(0.209, 1.35, 2.55);
    float turn = s * way.x - T * way.y + float(nth) * 2.0944, near = 0.5 + 0.5 * cos(turn), wide = 0.5 + 0.22 * near;
    float away = abs(t - way.z * sin(turn));
    if (away > wide + 0.75 || near < nearest) continue;
    nearest = near;
    found = away > wide ? vec2(0.0, step(0.45, near)) : vec2(0.3 + 0.25 * near + (0.25 + 0.35 * near) * run, 0.0);
  }
  return found;
}
float trail(float s, float t, float T) {
  float away = t * u_trail, row = floor(s / 9.0), light = 0.06 * step(abs(t), 1.5);
  if (away <= 0.0) return light;
  for (int nth = 0; nth < 2; nth++) {
    float n = row * 2.0 + float(nth), at = T * (0.45 + 0.4 * hash(n + 1.3)) + hash(n + 7.1), life = fract(at), turn = floor(at);
    if (hash(n * 1.7 + turn) > 0.6) continue;
    vec2 d = abs(vec2(s, away) - vec2((row + hash(n + turn + 2.0)) * 9.0, 2.5 + life * (5.0 + 8.0 * hash(n + turn * 1.9))));
    if (max(d.x, d.y) < 0.55) light = max(light, (1.0 - life) * 0.85);
  }
  return light;
}
`;

export { RIBBON_TRAIL_FRAG };
