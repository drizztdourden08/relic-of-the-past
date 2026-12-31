/* @layer bridge-wasm @kind data */
const MODERN_FIRE_GLSL = `float flameField(vec2 at, float middle, float wide, float tall, float seed) {
  float foot = min(3.6, tall * 0.3), high = at.y - abs(middle) * 0.45 - 1.3 * noise(vec2(at.x * 0.7 + seed * 23.0, u_time * 1.1)) + 0.9, up = max(high, 0.0) / tall;
  if (high < 0.0 || up > 1.1) return 0.0;
  float rise = u_time * (1.5 + 0.3 * fract(seed * 5.0)), scale = 5.0 / max(wide, 2.0);
  float slow = turmoil(vec2(at.x * 0.11 * scale + seed * 37.0, at.y * 0.085 * scale - rise * 1.5)), quick = turmoil(vec2(at.x * 0.3 * scale + seed * 11.0 + slow * 1.6, at.y * 0.17 * scale - rise * 3.2));
  float bend = (v_hot.w * 1.1 + u_lean) * up * up + (slow - 0.5) * wide * 1.9 * up;
  float side = wide * 1.75 * mix(0.2, 0.62, smoothstep(0.0, foot, high)) * pow(max(1.0 - up * 0.86, 0.0), 1.1);
  float body = 1.0 - abs(at.x - middle - bend) / max(side, 0.2);
  return clamp(body * 1.25 + (quick - 0.52) * (0.35 + 1.5 * up) - up * up * 0.72, 0.0, 1.2) * smoothstep(0.0, foot * 0.55, high) * (1.0 - smoothstep(0.78, 1.08, up));
}

float modernHeat(vec2 at, float size) {
  float seed = v_root.w, wide = v_shape.x * (0.45 + 0.55 * size), tall = v_shape.y * size * u_tall * (0.96 + 0.12 * mod(v_warm.w, 10.0));
  float best = flameField(at, 0.0, wide * 0.8, tall * (0.92 + 0.26 * noise(vec2(seed * 53.0, u_time * 1.6))), seed);
  if (wide < 3.2) return best;
  float left = flameField(at, -wide * 0.42, wide * 0.52, tall * (0.42 + 0.4 * noise(vec2(seed * 17.0 + 3.0, u_time * 1.9))), seed + 0.31);
  float right = flameField(at, wide * 0.42, wide * 0.52, tall * (0.42 + 0.4 * noise(vec2(seed * 29.0 + 8.0, u_time * 1.8))), seed + 0.67);
  return max(best, max(left, right)) + 0.22 * min(best, max(left, right));
}

vec4 heatColor(float heat, float up) {
  vec3 hot = v_hot.rgb, edge = hot * vec3(0.95, 0.26, 0.16), body = min(hot * vec3(1.18, 0.66, 0.34), 1.0), inner = min(hot * vec3(1.22, 1.08, 0.7), 1.0), white = mix(hot, vec3(1.0), 0.78);
  vec3 tone = mix(edge, body, smoothstep(0.06, 0.34, heat));
  tone = mix(tone, inner, smoothstep(0.3, 0.62, heat));
  tone = mix(tone, white, smoothstep(0.62, 0.98, heat) * (1.0 - 0.7 * smoothstep(0.2, 0.75, up)) * (depthOf() == 2.0 ? 0.45 + 0.55 * smoothstep(0.1, 0.42, up) : 1.0));
  float cover = smoothstep(0.0, 0.5, heat) * (0.9 - 0.3 * smoothstep(0.3, 1.0, up));
  return vec4(tone * cover, cover * 0.78);
}

vec4 modernSparks(vec2 at, float size) {
  vec4 all = vec4(0.0);
  for (int one = 0; one < 4; one += 1) {
    float own = float(one) * 0.29 + v_root.w, turn = u_time * (0.4 + 0.2 * fract(own * 7.3)) + own * 5.0, life = fract(turn), pick = hash(vec2(floor(turn), own));
    if (pick < 0.35) continue;
    vec2 spark = vec2((pick - 0.67) * v_shape.x * 2.2 + sin(life * 6.0 + own * 40.0) * 1.7 + v_hot.w * life * 2.0, v_shape.y * (0.4 + 1.05 * life)) + driftOf(life * 1.9) * 0.8;
    float away = length((at - spark) * vec2(1.0, 0.7)), shine = exp(-away * away * 9.0) + 0.16 * exp(-away * away * 1.3);
    all += vec4(mix(v_hot.rgb * vec3(1.0, 0.42, 0.2), min(v_hot.rgb * 1.2, 1.0), 1.0 - life), 0.5) * shine * (1.0 - life * life) * size;
  }
  return all;
}

float modernSmoke(vec2 at, float size) {
  float up = (at.y - v_shape.y * 0.8) / 26.0;
  if (up < 0.0 || up > 1.0) return 0.0;
  float away = (at.x - smokeWay(up)) / (1.3 + 4.2 * up), thick = turmoil(vec2(at.x * 0.24 + v_root.w * 9.0, at.y * 0.13 - u_time * 1.1));
  return exp(-away * away) * smoothstep(0.25, 0.75, thick) * smoothstep(0.0, 0.2, up) * (1.0 - up) * 0.3 * size * floor(v_warm.w / 10.0) / 4.0;
}

vec4 modernFire(vec2 at, float size, vec2 area, vec4 box) {
  vec4 color = vec4(vec3(0.6), 1.0) * modernSmoke(at, size) * (v_warm.a > 9.0 ? 1.0 : 0.0);
  vec4 flame = heatColor(modernHeat(at, size), at.y / v_shape.y);
  color = flame + color * (1.0 - flame.a);
  if (mod(floor(v_shape.z), 2.0) >= 1.0) color += modernSparks(at, size);
  vec2 far = (at - vec2(0.0, v_shape.y * 0.34)) / vec2(v_shape.x * 1.5, v_shape.y * 0.72), inside = min(area - box.xy, box.zw - area);
  float halo = exp(-dot(far, far) * 1.6) * 0.2 * size * smoothstep(0.0, 3.0, inside.x);
  return color + vec4(v_hot.rgb * vec3(1.0, 0.5, 0.24) * halo, 0.0) * (1.0 - color.a);
}
`;

export { MODERN_FIRE_GLSL };
