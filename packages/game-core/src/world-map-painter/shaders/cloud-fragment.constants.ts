/* @layer bridge-wasm @kind constants */
const CLOUD_FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D uHidden;
uniform vec2 uView, uMiddle;
uniform float uTall, uTime, uThin;
uniform vec3 uTones[3];
out vec4 colour;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float cover(vec2 p) {
  vec2 out2 = max(vec2(128.0) - p, p - vec2(384.0));
  float edge = smoothstep(14.0, 34.0, max(out2.x, out2.y) + noise(p / 9.0) * 12.0);
  float hidden = texture(uHidden, (p - 128.0) / 256.0 + (noise(p / 11.0) - 0.5) * 0.03).r;
  return max(edge, smoothstep(0.25, 0.75, hidden));
}
float body(vec2 p) {
  float inside = -1e3;
  for (int size = 0; size < 2; size++) {
    float cell = size == 0 ? 17.0 : 10.0;
    vec2 grid = floor(p / cell);
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 id = grid + vec2(x, y);
      vec2 jump = vec2(hash(id * 0.73 + float(size)), hash(id * 0.41 + 9.3));
      vec2 sway = vec2(sin(uTime * 0.13 + jump.x * 40.0), cos(uTime * 0.11 + jump.y * 40.0)) * cell * 0.05;
      vec2 middle = (id + 0.5 + (jump - 0.5) * 0.5) * cell + sway;
      float radius = cell * mix(0.62, 0.98, jump.y) * smoothstep(0.05, 0.7, cover(middle));
      if (radius > 0.6) inside = max(inside, radius - length(p - middle));
    }
  }
  return max(inside, (cover(p) - 0.985) * 400.0);
}
float heap(vec2 from, float seed) {
  float inside = -1e3;
  for (int n = 0; n < 5; n++) {
    float turn = float(n) - 2.0;
    vec2 middle = vec2(turn * 4.6, -abs(sin(turn * 1.7 + seed * 6.0)) * 2.4 + abs(turn) * 1.5);
    inside = max(inside, 6.6 - abs(turn) * 1.1 + hash(vec2(seed, float(n))) * 1.4 - length(from - middle));
  }
  return inside;
}
vec3 heaps(vec2 p, float step, vec3 tone) {
  vec2 cell = vec2(38.0, 15.0), drift = vec2(uTime * 0.25, 0.0);
  float row = floor(p.y / cell.y);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    float line = row + float(y);
    vec2 at = p - drift + vec2(mod(line, 2.0) * cell.x * 0.5, 0.0);
    vec2 id = vec2(floor(at.x / cell.x) + float(x), line);
    float seed = hash(id * 0.31 + 2.0);
    if (seed < 0.35) continue;
    vec2 middle = (id + 0.5 + (vec2(hash(id), hash(id + 5.0)) - 0.5) * vec2(0.35, 0.4)) * cell;
    float size = mix(0.7, 1.25, seed) * smoothstep(0.6, 1.0, cover(p + middle - at));
    if (size < 0.2) continue;
    vec2 from = (at - middle) / size;
    float inside = heap(from, seed) * size, foot = 1.0 - smoothstep(-1.0, 5.0, from.y);
    tone = mix(tone, uTones[0], (1.0 - smoothstep(0.4, 2.6, -inside)) * 0.42 * foot * float(inside < 0.0));
    float rim = 1.0 - smoothstep(0.7, 1.9, inside);
    tone = mix(tone, mix(uTones[1], uTones[2], rim), smoothstep(-step, step, inside) * foot);
  }
  return tone;
}
void main() {
  vec2 away = vec2(gl_FragCoord.x - uView.x * 0.5, uView.y * 0.5 - gl_FragCoord.y);
  float step = uTall / uView.y;
  vec2 p = uMiddle + away * step;
  float inside = body(p);
  float solid = smoothstep(-step, step, inside);
  vec3 tone = mix(uTones[2], uTones[1], smoothstep(0.5, 1.6, inside));
  if (solid > 0.0) tone = heaps(p, step, tone);
  vec2 drift = p - uTime * vec2(0.5, 0.13);
  float veil = noise(drift / 34.0) * 0.6 + noise(drift / 13.0 + 7.0) * 0.4;
  float thin = (smoothstep(0.60, 0.66, veil) * 0.10 + smoothstep(0.70, 0.76, veil) * 0.08) * uThin;
  float alpha = max(solid, thin);
  colour = vec4(mix(uTones[2], tone, solid) * alpha, alpha);
}`;

export { CLOUD_FRAGMENT };
