/* @layer bridge-wasm @kind data */
const FIRE_HEAT_GLSL = `vec2 warped(vec2 at, float share) {
  float own = seedOf();
  vec2 flow = vec2(noise(vec2(at.x * 0.24 + own, at.y * 0.17 - u_time * 2.6)), noise(vec2(at.x * 0.24 + own + 19.0, at.y * 0.17 - u_time * 2.1))) - 0.5;
  return at + flow * share * v_shape.x * (0.35 + 0.75 * clamp(at.y / v_shape.y, 0.0, 1.0));
}

vec2 heatPlace(vec2 at) {
  if (!IS_MODERN) return warped(at, 1.0);
  if (u_simple > 0.5) return warped(at, 0.85);
  vec2 rough = vec2(noise(at * 0.8 + vec2(seedOf(), -u_time * 4.1)), noise(at * 0.8 + vec2(-u_time * 1.7, seedOf()))) - 0.5;
  return warped(at + 0.55 * rough * min(v_shape.x * 0.4, 2.0), 0.85);
}

vec3 heatAt(vec2 at) {
  vec3 all = vec3(0.0);
  int row = int(v_root.w);
  if (row < 0) return all;
  for (int one = 0; one < u_counts.x; one += 1) {
    vec4 place = texelFetch(u_pieces, ivec2(one * 2, row), 0);
    vec2 way = at - place.xy;
    float far = (u_simple > 0.5 ? 2.2 : 3.4) * max(place.z, place.w);
    if (place.z <= 0.0 || dot(way, way) > far * far) continue;
    vec4 look = texelFetch(u_pieces, ivec2(one * 2 + 1, row), 0);
    vec2 own = vec2(way.x * look.y - way.y * look.z, way.x * look.z + way.y * look.y);
    own.x += look.w * place.z * sin(own.y / place.w * 2.4);
    vec2 share = own / place.zw;
    float near = exp(-1.15 * dot(share, share)), wide = exp(-0.3 * dot(share, share));
    all += look.x > 0.0 ? vec3(look.x * near, 0.0, look.x * wide) : vec3(0.0, -look.x * near, 0.0);
  }
  return all;
}
`;

export { FIRE_HEAT_GLSL };
