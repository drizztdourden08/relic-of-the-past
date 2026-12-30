/* @layer bridge-wasm @kind data */
const SURFACE_FALL_SHAPE = `
const float LIP_SPEED = 24.0;
const float PULL = 170.0;
const float LONG_WAY = 56.0;
struct Sheet { float top; float foot; float side; float across; float down; vec3 rock; };

vec3 rockAt(vec2 area, float left, float right) {
  float across = left < right ? -2.0 * left - 1.0 : 2.0 * right + 1.0;
  ivec2 there = clamp(ivec2(floor(area + vec2(across, 0.0))), ivec2(0), ivec2(u_size) - 1);
  uint entry = uint(round(texelFetch(u_mirror, there, 0).b * 255.0));
  bool isWater = entry == 0u || (texelFetch(u_kinds, ivec2(int(entry), 0), 0).r & 7u) > 0u;
  return isWater ? tone(1) * 0.55 : colorOf(entry) / max(u_bright, 0.01) * mix(vec3(0.62, 0.68, 0.8), vec3(1.0), u_room);
}

Sheet sheetAt(vec2 area) {
  vec4 run = texelFetch(u_falls, ivec2(area), 0) * 255.0;
  vec2 part = fract(area);
  float top = run.r - 1.0 + part.y, left = run.b - 1.0 + part.x, right = run.a - part.x;
  return Sheet(top, run.g - part.y, min(left, right), (left - right) * 0.5, smoothstep(0.0, LONG_WAY, top), rockAt(area, left, right));
}

float airTime(float top) {
  return (sqrt(LIP_SPEED * LIP_SPEED + 2.0 * PULL * max(top, 0.0)) - LIP_SPEED) / PULL;
}

vec3 whiteOf(float share) { return mix(tone(3), vec3(1.0), share); }

vec3 waterStep(float level) {
  if (level < 1.0) return tone(1) * 0.86;
  if (level < 2.0) return tone(1);
  if (level < 3.0) return mix(tone(1), tone(2), 0.6);
  if (level < 4.0) return tone(2);
  if (level < 5.0) return mix(tone(2), tone(4), 0.75);
  if (level < 6.0) return mix(tone(4), tone(3), 0.35);
  if (level < 7.0) return mix(tone(4), tone(3), 0.8);
  return level < 8.0 ? whiteOf(0.15) : whiteOf(0.6);
}
`;

export { SURFACE_FALL_SHAPE };
