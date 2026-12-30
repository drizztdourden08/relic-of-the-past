/* @layer bridge-wasm @kind data */
const SURFACE_SWELL = `
struct Swell { float high; vec2 slope; float light; };
Swell g_wave = Swell(0.5, vec2(0.0), 0.0);

Swell swellOf(vec2 at, float open) {
  float high = swell(at, open);
  vec2 slope = vec2(swell(at + vec2(2.0, 0.0), open), swell(at + vec2(0.0, 2.0), open)) - high + g_push.yz * 1.5;
  high = clamp(high + g_push.x * 0.4, 0.0, 1.0);
  return Swell(high, slope, clamp(dot(slope, vec2(-2.2, -5.4)), -1.0, 1.0));
}

vec3 stepped(vec3 low, vec3 calm, vec3 high, vec3 top, float level) {
  if (level < 0.5) return low;
  if (level < 1.5) return mix(low, calm, 0.55);
  if (level < 2.5) return calm;
  if (level < 3.5) return mix(calm, high, 0.55);
  return level < 4.5 ? high : top;
}

float inSteps(float share, float wobble) {
  return clamp(floor(share * DEPTH_STEPS + 0.5 + wobble) / DEPTH_STEPS, 0.0, 1.0);
}
`;

export { SURFACE_SWELL };
