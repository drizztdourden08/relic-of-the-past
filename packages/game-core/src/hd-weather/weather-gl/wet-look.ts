/* @layer bridge-wasm @kind data */
import { WET_POOLS } from './wet-pools';

const WET_LOOK = `
uniform float u_wet;
float g_drained = 1.0;
${WET_POOLS}
vec3 stormPaint(vec3 paint, vec3 cold, vec3 warm) {
  float grey = dot(paint, vec3(0.3, 0.55, 0.15)), share = u_wet * g_drained;
  vec3 pale = mix(paint, grey * vec3(0.9, 1.0, 1.14), 0.72 * share);
  vec3 dull = mix(paint, vec3(grey), 0.5 * share);
  return pale * cold + dull * warm;
}

vec3 lampsBeside(vec2 area) {
  return texture(u_lamps, clamp(area / u_size, 0.0, 1.0)).rgb * 2.0 * u_more.x;
}

vec3 wetShine(vec3 color, vec3 paint, vec3 cold, vec2 area, float up) {
  if (u_wet <= 0.0 || g_drained < 1.0 || up < 0.9) return color;
  if (texelFetch(u_surface, ivec2(area), 0).x > 0.5) return color;
  vec2 world = area + u_home;
  float wet = bareAt(sqrt(paint)) * mix(0.3, 1.0, poolAt(world)) * u_wet;
  vec2 ripple = vec2(wetNoise(world / vec2(3.0, 1.6) + u_time * 1.9), wetNoise(world / vec2(3.4, 1.8) - u_time * 1.6)) - 0.5;
  float gleam = gleamAt(world, ripple, u_time);
  vec3 mirrored = max(lampsBeside(area + vec2(ripple.x * 6.0, -9.0 - ripple.y * 14.0)), 0.7 * lampsBeside(area + vec2(ripple.x * 9.0, -24.0 - ripple.y * 20.0)));
  return color * (1.0 - 0.32 * wet) + wet * (cold * (0.05 + 0.16 * gleam) + mirrored * (0.04 + 0.3 * gleam));
}
`;

export { WET_LOOK };
