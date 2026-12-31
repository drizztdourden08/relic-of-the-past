/* @layer bridge-wasm @kind data */
const LIT_INSIDE_GLSL = `float insideLight(vec2 at, vec4 box, vec2 fire) {
  vec2 share = (at - box.xy) / (box.zw - box.xy), way = (at - fire) * vec2(0.8, 1.25);
  float wall = min(share.x, 1.0 - share.x), near = exp(-dot(way, way) / 26.0);
  float light = 0.34 + 0.62 * near + 0.2 * share.y - 0.2 * (1.0 - smoothstep(0.0, 0.16, wall)) - 0.16 * (1.0 - smoothstep(0.05, 0.32, share.y));
  return light * (0.8 + 0.28 * v_hot.w) + 0.14 * (noise(at * 0.7 + vec2(seedOf(), u_time * 1.3)) - 0.5);
}

vec4 litInside(vec2 at, vec2 cell, vec3 art, float size) {
  bool isBed = isInside(cell, v_bed), isSlot = coverOf() == 4 && isInside(cell, v_slot);
  if (coverOf() != 4 || !(isBed || isSlot) || topOf(art) > 0.45) return vec4(0.0);
  vec2 here = u_modern > 0.5 ? at : cell;
  float light = insideLight(here, isBed ? v_bed : v_slot, isBed ? v_root.xy : (v_slot.xy + v_slot.zw) * 0.5) * size;
  if (u_modern > 0.5) return vec4(tinted(mix(mix(vec3(0.3, 0.08, 0.05), vec3(0.76, 0.27, 0.09), smoothstep(0.12, 0.55, light)), vec3(0.96, 0.46, 0.13), smoothstep(0.5, 1.1, light))), 1.0) * 0.94 * size;
  vec3 tone = light > 0.86 ? vec3(0.94, 0.47, 0.17) : light > 0.56 ? vec3(0.72, 0.26, 0.13) : light > 0.32 ? vec3(0.5, 0.15, 0.12) : vec3(0.3, 0.1, 0.11);
  return vec4(tinted(tone), 1.0) * 0.94 * size;
}
`;

export { LIT_INSIDE_GLSL };
