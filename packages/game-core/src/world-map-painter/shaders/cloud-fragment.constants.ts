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
float puff(vec2 delta, vec2 radii) {
  vec2 uv = delta / radii;
  return 1.0 - smoothstep(0.08, 1.0, dot(uv, uv));
}
vec3 cloudLayer(vec2 p, vec2 cell, vec2 wind, float layer, vec3 under) {
  vec2 at = (p - wind * uTime) / cell;
  vec2 first = floor(at - 0.5);
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
    vec2 id = first + vec2(x, y);
    float seed = hash(id + layer), phase = seed * 6.2832;
    vec2 offset = vec2(hash(id + 7.3), hash(id + 2.4)) - 0.5;
    float beat = uTime * mix(0.15, 0.30, seed) + phase;
    vec2 d = at - (id + 0.5 + offset * 0.26 + vec2(sin(beat), cos(beat * 0.73 + phase)) * 0.09);
    d /= mix(0.74, 1.0, seed);
    d.y += d.x * (seed - 0.5) * 0.45;
    float base = puff(d, vec2(0.56, 0.34));
    float crown = puff(d - vec2(-0.08, -0.14), vec2(0.32, 0.32));
    float side = puff(d - vec2(0.22, -0.07), vec2(0.27, 0.25));
    float volume = 1.0 - (1.0 - base) * (1.0 - crown) * (1.0 - side);
    float light = clamp(0.42 + crown * 0.40 + side * 0.18 - d.y * 0.85, 0.0, 1.0);
    vec3 tone = mix(uTones[0], uTones[2], light);
    under = mix(under, tone, volume * 0.89);
  }
  return under;
}
void main() {
  vec2 away = vec2(gl_FragCoord.x - uView.x * 0.5, uView.y * 0.5 - gl_FragCoord.y);
  vec2 p = uMiddle + away * (uTall / uView.y);
  float fog = cover(p);
  float wisp = uThin * 0.09 * smoothstep(0.49, 0.80, noise((p - vec2(0.9, 0.23) * uTime) / 21.0));
  float alpha = mix(wisp, 1.0, fog);
  vec3 tone = uTones[1];
  if (fog > 0.0) {
    tone = cloudLayer(p, vec2(29.0, 20.0), vec2(1.45, -0.25), 19.3, mix(uTones[0], uTones[1], 0.34));
    tone = cloudLayer(p, vec2(18.0, 12.0), vec2(2.85, 0.44), 72.6, tone);
  }
  colour = vec4(tone * alpha, alpha);
}`;

export { CLOUD_FRAGMENT };
