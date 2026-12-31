/* @layer bridge-wasm @kind data */
const SPIKE_BLOCK = `
vec4 blockAt(ivec2 at, uint entry, uint ink) {
  uint part = (entry - SPIKES - 1u) & 3u;
  vec2 from = vec2(at & 7) + vec2(float(part & 1u), float(part >> 1)) * 8.0 - 7.5, light = lightAt(vec2(at) - from);
  float far = length(from - vec2(0.0, 1.0) + light * 1.5);
  if (ink < 3u) return vec4(0.0, 0.0, 0.0, (ink == 1u ? 0.68 : 0.5) * (1.0 - smoothstep(4.5, 9.0, far)));
  bool isBoss = abs(from.x) < 3.1 && abs(from.y) < 2.6;
  float lit = 0.5 + 0.5 * dot(normalize(from), light);
  vec3 color = isBoss ? metal(int(ink)) : mix(metal(3), metal(4), clamp(lit * 0.8 + smoothstep(4.0, 7.5, length(from)) * 0.4, 0.0, 1.0));
  return vec4(isBoss && ink == 3u ? mix(color, metal(2), 0.35 - 0.35 * lit) : color, 1.0);
}
`;

export { SPIKE_BLOCK };
