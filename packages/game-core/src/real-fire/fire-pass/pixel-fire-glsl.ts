/* @layer bridge-wasm @kind data */
const PIXEL_FIRE_GLSL = `vec4 pixelSparks(vec2 at) {
  int row = int(v_root.w);
  for (int one = 0; one < u_counts.y && row >= 0; one += 1) {
    vec4 spark = texelFetch(u_pieces, ivec2(u_counts.x * 2 + one, row), 0);
    if (spark.z <= 0.0 || spark.w < 0.3) continue;
    vec2 way = floor(at) - floor(spark.xy);
    if (way == vec2(0.0)) return vec4(tinted(spark.w > 0.62 ? vec3(1.0, 0.8, 0.3) : vec3(0.94, 0.47, 0.17)), 1.0);
    if (spark.z > 0.4 && way == vec2(-1.0)) return vec4(tinted(vec3(0.94, 0.47, 0.17)), 1.0);
  }
  return vec4(0.0);
}

vec4 pixelFire(vec2 at, vec2 cell, vec3 art) {
  if (!mayBurn(cell, art)) return vec4(0.0);
  float own = seedOf(), rim = noise(vec2(at.x * 0.33 + own, at.y * 0.26 - u_time * 1.6)), torn = 0.09 * (hash(cell + floor(u_time * 10.0)) - 0.5);
  vec3 heat = heatAt(warped(at, 1.0));
  float here = heat.x + torn;
  if (here > 1.62) return vec4(tinted(vec3(1.0, 0.965, 0.82)), 1.0) * 0.97;
  if (here > 0.58) return vec4(tinted(vec3(1.0, 0.8, 0.3)), 1.0) * 0.93;
  if (here > mix(0.56, 0.36, smoothstep(0.22, 0.5, rim))) return vec4(tinted(vec3(0.94, 0.47, 0.17)), 1.0) * 0.88;
  if (here > mix(0.56, 0.22, smoothstep(0.38, 0.62, rim))) return vec4(tinted(vec3(0.72, 0.2, 0.18)), 1.0) * 0.82;
  vec4 spark = pixelSparks(at);
  if (spark.a > 0.0) return spark;
  return heat.y > 0.42 + 0.3 * (hash(cell * 1.7) - 0.5) ? vec4(0.3, 0.27, 0.345, 1.0) * 0.72 : vec4(0.0);
}
`;

export { PIXEL_FIRE_GLSL };
