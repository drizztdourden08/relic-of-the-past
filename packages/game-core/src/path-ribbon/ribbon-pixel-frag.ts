/* @layer bridge-wasm @kind data */
import { RIBBON_MASKS_FRAG } from './ribbon-masks-frag';
import { RIBBON_TRAIL_FRAG } from './ribbon-trail-frag';

const RIBBON_PIXEL_FRAG = `${RIBBON_MASKS_FRAG}
uniform vec3 u_deep; uniform vec3 u_pale;
uniform float u_time, u_from, u_ahead, u_total, u_grow, u_fade, u_strength, u_light, u_move;
float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
float soft(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(hash(i), hash(i + 1.0), f); }
${RIBBON_TRAIL_FRAG}
float dither(vec2 p) { vec2 q = mod(p, 4.0); float b = mod(q.x + 2.0 * mod(q.x + q.y, 2.0), 4.0) + 4.0 * mod(floor(q.y / 2.0) + 2.0 * mod(floor(q.x / 2.0) + floor(q.y / 2.0), 2.0), 4.0); return (b + 0.5) / 16.0; }
float edge = 0.0;
float ribbon(float s, float t, float T) {
  float body = t - 1.1 * sin(s * 0.043 - T * 0.8) - 0.8 * sin(s * 0.019 + T * 0.45);
  float run = 0.5 * soft(s * 0.05 - T * 1.5) + 0.5 * smoothstep(0.17, 0.02, abs(fract((s - T * 34.0) / 96.0) - 0.5));
  float one = abs(body - 0.9 * sin(s * 0.071 - T * 1.15)), two = abs(body - 2.0 * sin(s * 0.055 - T * 0.9 + 2.1));
  float light = one < 0.72 ? 0.36 + 0.64 * run : one < 1.6 ? 0.22 * run + 0.05 : 0.0;
  edge = one >= 0.72 && one < 1.78 ? 1.0 : 0.0;
  return max(light, two < 0.62 ? 0.16 + 0.32 * run : 0.0);
}
float sparks(float s, float t, vec2 up, float T) {
  float cell = floor(s / 34.0), rate = 0.25 + 0.1 * hash(cell), life = fract(T * rate + hash(cell + 11.0)), turn = floor(T * rate + hash(cell + 11.0));
  if (hash(cell * 1.7 + turn) > 0.3) return 0.0;
  vec2 d = abs(vec2(s, t) - vec2((cell + 0.2 + 0.6 * hash(cell + turn)) * 34.0, 0.0) - up * (2.0 + life * 7.0));
  return max(d.x, d.y) < 0.55 ? sin(life * 3.14159) * 0.75 : 0.0;
}
float whirl(vec2 p, float T, float quiet) {
  p.y *= 1.55; float r = length(p), turn = atan(p.y, p.x) + T * mix(1.3, 0.55, quiet) - 5.2 * exp(-r * 0.16);
  float arms = smoothstep(0.2, 0.75, cos(turn * 2.0)) * smoothstep(11.0, 5.0, r) * step(2.6, r) * mix(0.9, 0.5, quiet);
  return max(arms, r < 1.7 ? 0.7 + 0.25 * sin(T * 1.9) : 0.0);
}
void main() {
  if (underHud(v_at) > 0.5) discard;
  float T = floor(u_time * 12.0) / 12.0 * u_move, light, s = v_side.z;
  if (v_side.x > 1.5) light = whirl(v_uv, T + 3.0, v_side.y);
  else { s = v_uv.x; light = ribbon(s, v_uv.y / mix(0.4, 1.0, smoothstep(u_total, u_total - 22.0, s)), T); light = max(light, sparks(s, v_uv.y, v_side.xy, T) * u_move);
    if (u_trail != 0.0) { vec2 wound = braid(s, v_uv.y, u_time * u_move); edge = wound.y; light = max(wound.x, trail(s, v_uv.y, u_time * u_move) * (1.0 - edge)); } }
  float keep = 1.0;
  float gone = u_from + (v_side.x > 1.5 ? -14.0 : 9.0) - s;
  keep *= gone < 0.0 ? smoothstep(0.0, 14.0, -gone) : 0.0;
  keep *= 1.0 - smoothstep(u_from + u_ahead * 0.5, u_from + u_ahead, s);
  keep *= (1.0 - smoothstep(u_grow - 36.0, u_grow, s)) * u_fade;
  float over = covered(v_at);
  keep *= mix(1.0, 0.22, over);
  light *= keep;
  float level = floor(light * 3.6 + (dither(floor(v_at * u_grain)) - 0.5) * 0.85 + 0.42);
  if (level < 2.0 && edge > 0.5 && dither(floor(v_at * u_grain)) < keep * 1.2) {
    float dark = 0.34 * u_strength * mix(1.0, u_light, 0.8);
    gl_FragColor = vec4(vec3(0.2, 0.11, 0.03) * dark, dark);
    return;
  }
  if (level < 1.0) discard;
  level = min(level, 4.0);
  vec3 colour = level < 2.0 ? mix(u_deep, u_pale, 0.08) : level < 3.0 ? mix(u_deep, u_pale, 0.34) : level < 4.0 ? mix(u_deep, u_pale, 0.68) : u_pale;
  float a = (level < 2.0 ? 0.4 : level < 3.0 ? 0.62 : level < 4.0 ? 0.78 : 0.92) * u_strength * mix(1.0, u_light, 0.8);
  gl_FragColor = vec4(colour * a, a);
}`;

export { RIBBON_PIXEL_FRAG };
