/* @layer bridge-wasm @kind data */
const COAL_FIRE_GLSL = `bool isCoal(vec3 art) { return art.r > 0.3 && art.g < art.r * 0.82 && art.b < art.r * 0.5; }

vec4 coalBed(vec2 cell, vec3 art, vec2 at) {
  if (abs(at.x) > v_shape.x || abs(at.y) > v_shape.y || !isCoal(art)) return vec4(0.0);
  float live = noise(cell * 0.31 + vec2(seedOf(), u_time * 0.32)), warm = 0.4 * v_hot.w + 0.6 * live;
  float level = floor(smoothstep(0.22, 0.78, warm) * 4.0 + 0.5) / 4.0;
  vec3 tone = mix(art * vec3(0.84, 0.6, 0.5), min(art * vec3(1.12, 1.24, 1.1) + vec3(0.05, 0.05, 0.0), 1.0), level);
  return vec4(tone, 1.0) * (0.66 + 0.2 * level);
}

vec4 coalSparks(vec2 at) {
  if (v_slot.x < 0.0) return vec4(0.0);
  vec4 all = vec4(0.0);
  int most = min(u_counts.x, 3);
  for (int one = 0; one < most; one += 1) {
    float own = v_slot.y * 57.0 + float(one) * 3.3;
    if (one > 0 && hash(vec2(own, 2.0)) < 0.45) continue;
    float age = clamp(v_slot.x * (1.0 + 0.5 * hash(vec2(own, 5.0))), 0.0, 1.0), rise = 1.0 - (1.0 - age) * (1.0 - age);
    vec2 spark = vec2((hash(vec2(own, 1.0)) - 0.5) * 11.0 + (hash(vec2(own, 3.0)) - 0.5) * 9.0 * age + sin(age * 9.0 + own) * 0.8, hash(vec2(own, 4.0)) * 14.0 - 3.0 + rise * (12.0 + 9.0 * hash(vec2(own, 6.0))));
    vec4 tone = vec4(tinted(mix(vec3(1.0, 0.95, 0.74), vec3(1.0, 0.5, 0.14), smoothstep(0.1, 0.8, age))), 1.0) * (1.0 - age * age * age * age);
    float away = length(at - spark);
    all = max(all, tone * (IS_MODERN ? 1.0 - smoothstep(0.16 + 0.24 * hash(vec2(own, 8.0)), 0.36 + 0.4 * hash(vec2(own, 8.0)), away) : (floor(at) == floor(spark) ? 1.0 : 0.0)));
  }
  return all;
}

vec4 coalFire(vec2 at, vec2 cell, vec3 art, float size) {
  vec4 spark = coalSparks(at), bed = coalBed(cell, art, local(cell - v_root.xy));
  float halo = exp(-dot(at / vec2(9.0, 16.0), at / vec2(9.0, 16.0)) * 1.3) * 0.13 * (0.6 + 0.4 * v_hot.w);
  vec4 glow = vec4(v_hot.rgb * vec3(1.0, 0.36, 0.18) * (IS_MODERN ? halo : floor(halo * 40.0) / 40.0), 0.0);
  return (spark + (bed + glow * (1.0 - bed.a)) * (1.0 - spark.a)) * size;
}
`;

export { COAL_FIRE_GLSL };
