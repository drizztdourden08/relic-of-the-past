/* @layer bridge-wasm @kind data */
const WET_POOLS = `
float wetHash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float wetNoise(vec2 at) {
  vec2 cell = floor(at);
  vec2 f = fract(at);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(wetHash(cell), wetHash(cell + vec2(1.0, 0.0)), f.x), mix(wetHash(cell + vec2(0.0, 1.0)), wetHash(cell + vec2(1.0)), f.x), f.y);
}
float poolAt(vec2 world) {
  return smoothstep(0.5, 0.64, wetNoise(world / vec2(33.0, 17.0)) * 0.72 + wetNoise(world / vec2(10.0, 5.0) + 7.0) * 0.28);
}
float bareAt(vec3 color) {
  float top = max(color.r, max(color.g, color.b));
  return smoothstep(0.1, -0.04, (color.g - max(color.r, color.b)) / max(top, 0.04));
}
float gleamAt(vec2 world, vec2 ripple, float time) {
  return smoothstep(0.42, 0.96, wetNoise(world / vec2(3.6, 0.95) + ripple + vec2(time * 0.7, time * 1.3)));
}
`;

export { WET_POOLS };
