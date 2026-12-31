/* @layer bridge-wasm @kind data */
const PIXEL_FIRE_GLSL = `float tongue(vec2 at, float middle, float wide, float tall, float seed) {
  float ragged = abs(middle) * 0.4 + 1.6 * noise(vec2(seed * 13.0 + at.x * 0.8, u_time * 1.7)), high = at.y - (tall > 7.0 ? ragged : 0.0);
  float up = high / tall;
  if (up < 0.0 || up > 1.0) return -1.0;
  float bend = (v_hot.w * 1.1 + u_lean) * up * up + (noise(vec2(seed * 31.0, at.y * 0.16 - u_time * 3.1)) - 0.5) * 3.0 * up;
  float round = mix(0.34, 1.0, smoothstep(0.0, min(4.0, tall * 0.3), high));
  float side = wide * round * pow(1.0 - up, 0.72) * (0.72 + 0.5 * noise(vec2(seed * 7.0 + at.x * 0.2, at.y * 0.28 - u_time * 5.2)));
  return 1.0 - abs(at.x - middle - bend) / max(side, 0.35) - up * 0.18;
}

float underPot(vec2 at, float size) {
  float best = -1.0;
  for (int one = -2; one <= 2; one += 1) {
    float own = v_root.w + float(one) * 0.23, tall = v_shape.y * size * (1.0 - 0.16 * abs(float(one))) * (0.62 + 0.6 * noise(vec2(own * 47.0, u_time * 2.1)));
    best = max(best, tongue(at, float(one) * 2.7, 2.3, tall, own));
  }
  return best;
}

float heatOf(vec2 at, float size) {
  if (depthOf() == 1.0) return underPot(at, size);
  float seed = v_root.w, wide = v_shape.x * (0.45 + 0.55 * size), tall = v_shape.y * size * u_tall * (0.94 + 0.12 * mod(v_warm.w, 10.0));
  if (wide < 3.5) return tongue(at, 0.0, wide, tall * (0.86 + 0.28 * noise(vec2(seed * 53.0, u_time * 2.3))), seed);
  float best = tongue(at, 0.0, wide * 0.74, tall * (0.8 + 0.3 * noise(vec2(seed * 53.0, u_time * 1.9))), seed);
  best = max(best, tongue(at, -wide * 0.5, wide * 0.5, tall * (0.34 + 0.42 * noise(vec2(seed * 17.0 + 3.0, u_time * 2.6))), seed + 0.31));
  return max(best, tongue(at, wide * 0.5, wide * 0.5, tall * (0.34 + 0.42 * noise(vec2(seed * 29.0 + 8.0, u_time * 2.4))), seed + 0.67));
}

float coreAt(vec2 at, float size) {
  if (depthOf() == 1.0) return -1.0;
  float wide = v_shape.x * (0.45 + 0.55 * size), tall = v_shape.y * size * u_tall;
  float flick = noise(vec2(v_root.w * 71.0, u_time * 3.3));
  return tongue(at - vec2((flick - 0.5) * wide * 0.3, 0.6), 0.0, wide * 0.5, tall * (0.3 + 0.24 * flick), v_root.w + 0.13);
}

float sparkAt(vec2 at, float size) {
  for (int one = 0; one < 3; one += 1) {
    float own = float(one) * 0.37 + v_root.w, turn = u_time * (0.42 + 0.17 * fract(own * 7.3)) + own * 5.0;
    float life = fract(turn), pick = hash(vec2(floor(turn), own));
    if (pick < 0.45) continue;
    vec2 spark = vec2((pick - 0.72) * v_shape.x * 2.4 + sin(life * 7.0 + own * 40.0) * 1.6 + v_hot.w * life * 2.0, v_shape.y * (0.45 + 1.0 * life)) + driftOf(life * 1.9) * 0.8;
    if (all(equal(floor(at), floor(spark)))) return (1.0 - life * life) * size;
  }
  return 0.0;
}

float smokeAt(vec2 at, float size) {
  float up = (at.y - v_shape.y * 0.85) / 24.0;
  up = (at.y - driftOf(clamp(up, 0.0, 1.0) * 3.0).y * 0.7 - v_shape.y * 0.85) / 24.0;
  if (up < 0.0 || up > 1.0) return 0.0;
  float way = smokeWay(up), slope = (smokeWay(up + 0.06) - way) / 1.44;
  float away = abs(at.x - way) / sqrt(1.0 + slope * slope);
  float puff = noise(vec2((at.x - way) * 0.42 + slope * 0.6, at.y * 0.24 - u_time * 1.9)) - away / (2.2 + 3.4 * up);
  return step(0.1, puff) * (1.0 - up) * 0.36 * size * floor(v_warm.w / 10.0) / 4.0;
}

vec4 fireColor(float heat, float core, float up) {
  vec3 hot = v_hot.rgb, white = mix(hot, vec3(1.0), 0.74), inner = min(hot * vec3(1.2, 1.16, 1.0), 1.0);
  vec3 middle = min(vec3(hot.r * 1.17, hot.g * 0.72, hot.b * 0.45), 1.0), outer = vec3(hot.r * 0.95, hot.g * 0.36, hot.b * 0.34);
  float thin = 1.0 - (depthOf() == 1.0 ? 0.15 : 0.45) * smoothstep(0.35, 1.0, up);
  if (heat > 0.3 && core > 0.12) return vec4(white, 1.0) * 0.96;
  if (heat > 0.42) return vec4(inner, 1.0) * 0.88 * thin;
  if (heat > 0.19) return vec4(middle, 1.0) * 0.7 * thin;
  return heat > 0.0 ? vec4(outer, 1.0) * 0.42 * thin : vec4(0.0);
}

vec4 pixelFire(vec2 at, float size) {
  vec4 color = fireColor(heatOf(at, size), coreAt(at, size), at.y / v_shape.y);
  if (color.a == 0.0 && mod(floor(v_shape.z), 2.0) >= 1.0) {
    float spark = sparkAt(at, size);
    if (spark > 0.05) color = vec4(mix(v_hot.rgb * vec3(1.0, 0.5, 0.3), v_hot.rgb * 1.15, spark), 1.0) * (0.4 + 0.6 * spark);
  }
  if (color.a == 0.0 && v_warm.a > 9.0) color = vec4(vec3(0.62), 1.0) * smokeAt(at, size);
  return color;
}
`;

export { PIXEL_FIRE_GLSL };
