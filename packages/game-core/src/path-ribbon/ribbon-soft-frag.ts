/* @layer bridge-wasm @kind data */
const RIBBON_SOFT_FRAG = `
precision highp float;
varying vec2 v_uv; varying vec3 v_side; varying vec2 v_at;
uniform sampler2D u_cover; uniform vec2 u_coverAt; uniform float u_coverSide;
float covered(vec2 at) {
  vec2 p = (at - u_coverAt) / u_coverSide;
  if (u_coverSide < 1.0 || p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 0.0;
  return texture2D(u_cover, p).r;
}
uniform vec3 u_deep; uniform vec3 u_pale;
uniform float u_time, u_from, u_ahead, u_total, u_grow, u_fade, u_strength, u_light, u_move;
float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float soft(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
float bell(float d, float w) { d /= w; return exp(-d * d); }
// the ribbon: a veil, three thin strands that cross, and light that runs towards the goal
float ribbon(float s, float t, float T) {
  float sway = 1.1 * sin(s * 0.043 - T * 0.8) + 0.8 * sin(s * 0.019 + T * 0.45);
  float body = t - sway;
  float run = 0.45 + 0.75 * soft(s * 0.045 - T * 1.5) * soft(s * 0.013 - T * 0.5 + 7.0) + 0.35 * bell(fract((s - T * 34.0) / 120.0) - 0.5, 0.07);
  float a = body - 1.9 * sin(s * 0.071 - T * 1.15);
  float b = body - 1.9 * sin(s * 0.063 - T * 0.9 + 2.1);
  float c = body - 1.4 * sin(s * 0.092 - T * 1.35 + 4.2);
  float strands = bell(a, 0.62) * 0.62 + bell(b, 0.62) * 0.55 + bell(c, 0.5) * 0.42;
  return strands * run + bell(body, 2.4) * 0.26 * (0.55 + 0.6 * run) + bell(body, 6.0) * 0.12;
}
float sparks(float s, float t, vec2 up, float T) {
  float sum = 0.0;
  for (int k = -1; k <= 1; k++) {
    float cell = floor(s / 17.0) + float(k), h = hash(cell + 3.0);
    float life = fract(T * (0.22 + 0.16 * h) + hash(cell + 11.0));
    float round_ = floor(T * (0.22 + 0.16 * h) + hash(cell + 11.0));
    if (hash(cell * 1.7 + round_) > 0.42) continue;
    vec2 at = vec2((cell + hash(cell + round_)) * 17.0, (hash(cell + round_ + 5.0) - 0.5) * 5.0) + up * life * 9.0;
    vec2 d = vec2(s, t) - at;
    sum += exp(-dot(d, d) / 0.55) * sin(life * 3.14159) * 0.95;
  }
  return sum;
}
// where the way jumps, warps or ends: the strands turn into a small flat whirl
float whirl(vec2 p, float T, float quiet) {
  p.y *= 1.55; float r = length(p), turn = atan(p.y, p.x) + T * mix(1.25, 0.5, quiet) - 5.2 * exp(-r * 0.16);
  float arms = pow(0.5 + 0.5 * cos(turn * 3.0), 5.0) * bell(r - 5.5, 3.6) * mix(0.75, 0.3, quiet);
  float drift = pow(0.5 + 0.5 * cos(turn * 2.0 - T * 0.7 + 1.0), 7.0) * bell(r - 8.5, 2.2) * 0.4;
  float heart = bell(r, 3.2) * (0.34 + 0.12 * sin(T * 1.7)) + bell(r, 9.0) * 0.17;
  return arms + drift + heart;
}
void main() {
  float T = u_time * u_move, light = 0.0, s = v_side.z;
  if (v_side.x > 1.5) {
    light = whirl(v_uv, T + 3.0, v_side.y) * (1.0 - smoothstep(11.0, 15.0, length(v_uv * vec2(1.0, 1.55))));
  } else {
    s = v_uv.x;
    float close = smoothstep(u_total, u_total - 26.0, s);
    light = ribbon(s, v_uv.y / mix(0.35, 1.0, close), T) + sparks(s, v_uv.y, v_side.xy, T) * u_move;
    light *= 1.0 - smoothstep(11.0, 14.0, abs(v_uv.y));
  }
  float gone = u_from + (v_side.x > 1.5 ? -14.0 : 9.0) - s;                                     // behind him it breaks up into dust
  float dust = soft(v_uv.x * 0.9 + v_uv.y * 1.3 + 40.0);
  light *= gone < 0.0 ? smoothstep(0.0, 20.0, -gone) * 0.85 + 0.15 : (1.0 - smoothstep(0.0, 34.0, gone + dust * 22.0)) * 0.15;
  light *= 1.0 - smoothstep(u_from + u_ahead * 0.45, u_from + u_ahead, s);
  light *= 1.0 - smoothstep(u_grow - 46.0, u_grow, s);
  float over = covered(v_at);
  light *= mix(1.0, 0.13, over);
  light *= u_fade * u_strength * u_light;
  vec3 colour = mix(u_deep, u_pale, clamp(light * 0.95 - 0.12, 0.0, 1.0));
  float a = clamp(light, 0.0, 1.0);
  gl_FragColor = vec4(colour * a, a * 0.62);
}`;

export { RIBBON_SOFT_FRAG };
