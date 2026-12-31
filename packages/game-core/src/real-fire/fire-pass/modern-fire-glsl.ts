/* @layer bridge-wasm @kind data */
const MODERN_FIRE_GLSL = `vec3 heatTone(float heat) {
  vec3 tone = mix(vec3(0.5, 0.07, 0.01), vec3(1.0, 0.36, 0.06), smoothstep(0.1, 0.5, heat));
  tone = mix(tone, vec3(1.0, 0.72, 0.2), smoothstep(0.48, 1.05, heat));
  return tinted(mix(tone, vec3(1.0, 0.97, 0.84), smoothstep(1.05, 2.0, heat)));
}

vec4 modernSparks(vec2 at) {
  vec4 all = vec4(0.0);
  int row = int(v_root.w);
  for (int one = 0; one < u_counts.y && row >= 0; one += 1) {
    vec4 spark = texelFetch(u_pieces, ivec2(u_counts.x * 2 + one, row), 0);
    float away = length(at - spark.xy);
    if (spark.z <= 0.0 || away > 3.0) continue;
    float point = 1.0 - smoothstep(spark.z * 0.5, spark.z * 1.25, away), halo = exp(-away * away * 1.7) * 0.28;
    all += vec4(tinted(mix(vec3(1.0, 0.4, 0.1), vec3(1.0, 0.8, 0.4), spark.w)), 0.6) * (point + halo) * spark.w;
  }
  return all;
}

vec4 airGlow(vec2 at, float size) {
  if (coverOf() == 1 && at.y > 5.0) return vec4(0.0);
  vec2 way = at - vec2(0.0, v_shape.y * 0.32), wide = vec2(v_shape.x * 1.5 + 3.0, v_shape.y * 0.52 + 2.5);
  float far = dot(way / wide, way / wide), glow = 0.2 * exp(-far * 0.8) + (u_simple > 0.5 ? 0.0 : 0.12 * exp(-far * 0.3));
  vec2 inside = min(v_at - v_box.xy, v_box.zw - v_at);
  glow *= smoothstep(0.0, 6.0, min(inside.x, inside.y)) * v_hot.w * size * (coverOf() == 1 ? 0.4 : 1.0);
  return vec4(tinted(vec3(1.0, 0.34, 0.08)), 0.4) * glow;
}

vec4 modernFire(vec2 at, vec2 cell, vec3 art, float size) {
  vec4 color = vec4(0.0);
  bool inBox = v_slot.z > 0.0 && coverOf() == 4 && topOf(art) < 0.45 && (isInside(cell, v_bed) || isInside(cell, v_slot));
  if (mayBurn(cell, art)) {
    vec2 fine = u_simple > 0.5 ? at : at + 0.55 * vec2(noise(at * 0.8 + vec2(seedOf(), -u_time * 4.1)) - 0.5, noise(at * 0.8 + vec2(-u_time * 1.7, seedOf())) - 0.5) * min(v_shape.x * 0.4, 2.0);
    vec3 heat = heatAt(warped(fine, 0.85));
    float cover = smoothstep(0.05, 0.7, heat.x), smoke = smoothstep(0.25, 1.0, heat.y) * 0.2;
    color = vec4(vec3(0.24, 0.05, 0.035), 1.0) * smoke;
    vec4 flame = vec4(heatTone(heat.x) * cover, cover * mix(0.6, 0.94, smoothstep(0.2, 0.9, heat.x)));
    color = flame + color * (1.0 - flame.a);
    float near = min(heat.z * 0.34, 0.62) * (coverOf() == 1 ? 0.5 : inBox ? 0.3 : 1.0);
    color += vec4(tinted(vec3(1.0, 0.31, 0.06)), 0.62) * near * (1.0 - color.a);
    color += modernSparks(at) * (1.0 - color.a * 0.8);
  }
  return color + airGlow(at, size) * (1.0 - color.a * 0.6) * (inBox ? 0.25 : 1.0);
}
`;

export { MODERN_FIRE_GLSL };
