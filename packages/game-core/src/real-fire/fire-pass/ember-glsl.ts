/* @layer bridge-wasm @kind data */
const EMBER_GLSL = `vec4 emberAt(vec2 at, vec2 cell, vec3 art, float size) {
  int cover = coverOf();
  if ((cover != 1 && cover != 2) || !isInside(cell, v_bed)) return vec4(0.0);
  float near = 1.0 - smoothstep(0.0, cover == 2 ? 9.5 : 14.0, length(at * vec2(1.25, 0.9)));
  if (cover == 1 && isPot(cell)) return vec4(tinted(vec3(0.84, 0.31, 0.05)), 0.7) * (at.y < 5.0 ? 0.42 * (1.0 - at.y / 5.0) : 0.0) * size;
  vec2 here = u_modern > 0.5 ? at : local(cell - v_root.xy);
  float glow = near * (0.45 + 0.75 * noise(here * 0.9 + vec2(seedOf(), u_time * 0.7)));
  if (cover == 2 && topOf(art) > 0.36) glow *= 0.5;
  if (cover == 1) glow *= topOf(art) > 0.25 ? 0.3 : 1.0 - smoothstep(1.5, 4.0, at.y);
  vec3 tone = tinted(mix(vec3(0.8, 0.2, 0.04), vec3(0.97, 0.56, 0.1), smoothstep(0.35, 0.95, glow)));
  return vec4(tone, 0.85) * clamp(glow, 0.0, 1.0) * size;
}
`;

export { EMBER_GLSL };
