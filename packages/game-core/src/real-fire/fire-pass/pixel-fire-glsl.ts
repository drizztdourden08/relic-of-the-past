/* @layer bridge-wasm @kind data */
const PIXEL_FIRE_GLSL = `vec4 pixelFire(vec2 at, vec2 cell, bool burns, vec3 heat, vec4 spark) {
  if (!burns) return vec4(0.0);
  float own = seedOf(), rim = noise(vec2(at.x * 0.33 + own, at.y * 0.26 - u_time * 1.6)), torn = 0.09 * (hash(cell + floor(u_time * 10.0)) - 0.5);
  float here = heat.x + torn;
  if (here > 1.62) return vec4(tinted(vec3(1.0, 0.965, 0.82)), 1.0) * 0.97;
  if (here > 0.58) return vec4(tinted(vec3(1.0, 0.8, 0.3)), 1.0) * 0.93;
  if (here > mix(0.56, 0.36, smoothstep(0.22, 0.5, rim))) return vec4(tinted(vec3(0.94, 0.47, 0.17)), 1.0) * 0.88;
  if (here > mix(0.56, 0.22, smoothstep(0.38, 0.62, rim))) return vec4(tinted(vec3(0.72, 0.2, 0.18)), 1.0) * 0.82;
  if (spark.a > 0.0) return spark;
  return heat.y > 0.42 + 0.3 * (hash(cell * 1.7) - 0.5) ? vec4(0.3, 0.27, 0.345, 1.0) * 0.72 : vec4(0.0);
}
`;

export { PIXEL_FIRE_GLSL };
