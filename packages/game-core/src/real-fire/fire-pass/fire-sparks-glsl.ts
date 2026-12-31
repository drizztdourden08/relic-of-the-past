/* @layer bridge-wasm @kind data */
const FIRE_SPARKS_GLSL = `vec4 pixelSpark(vec2 at, vec4 spark) {
  vec2 way = floor(at) - floor(spark.xy);
  if (spark.w < 0.3) return vec4(0.0);
  if (way == vec2(0.0)) return vec4(tinted(spark.w > 0.62 ? vec3(1.0, 0.8, 0.3) : vec3(0.94, 0.47, 0.17)), 1.0);
  return spark.z > 0.4 && way == vec2(-1.0) ? vec4(tinted(vec3(0.94, 0.47, 0.17)), 1.0) : vec4(0.0);
}

vec4 modernSpark(vec2 at, vec4 spark) {
  float away = length(at - spark.xy);
  if (away > 3.0) return vec4(0.0);
  float point = 1.0 - smoothstep(spark.z * 0.5, spark.z * 1.25, away), halo = exp(-away * away * 1.7) * 0.28;
  return vec4(tinted(mix(vec3(1.0, 0.4, 0.1), vec3(1.0, 0.8, 0.4), spark.w)), 0.6) * (point + halo) * spark.w;
}

vec4 sparksAt(vec2 at) {
  vec4 all = vec4(0.0);
  int row = int(v_root.w);
  for (int one = 0; one < u_counts.y && row >= 0; one += 1) {
    vec4 spark = texelFetch(u_pieces, ivec2(u_counts.x * 2 + one, row), 0);
    if (spark.z <= 0.0) continue;
    if (IS_MODERN) all += modernSpark(at, spark);
    else if (all.a == 0.0) all = pixelSpark(at, spark);
  }
  return all;
}
`;

export { FIRE_SPARKS_GLSL };
