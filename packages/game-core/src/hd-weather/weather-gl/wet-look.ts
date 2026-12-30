/* @layer bridge-wasm @kind data */
import { WET_POOLS } from './wet-pools';

const WET_LOOK = `
uniform float u_wet;
${WET_POOLS}
vec3 lampsBeside(vec2 area) {
  return texture(u_lamps, clamp(area / u_size, 0.0, 1.0)).rgb * 2.0 * u_more.x;
}

vec4 groundAt(vec2 area) { return texelFetch(u_surface, ivec2(clamp(area, vec2(0.0), u_size - 1.0)), 0); }

float levelness(vec2 area) {
  vec4 here = groundAt(area);
  if (here.x > 0.5) return 0.0;
  float drop = max(abs(groundAt(area - vec2(0.0, 11.0)).y - here.y), abs(groundAt(area + vec2(0.0, 11.0)).y - here.y));
  return (1.0 - smoothstep(0.8, 2.4, drop)) * (1.0 - smoothstep(0.02, 0.12, dot(here.zw, here.zw)));
}

vec3 wetShine(vec3 color, vec3 paint, vec3 cold, vec2 area) {
  float level = levelness(area);
  if (level <= 0.0) return color;
  vec2 world = area + u_home;
  float wet = bareAt(sqrt(paint)) * mix(0.3, 1.0, poolAt(world)) * u_wet * level;
  vec2 ripple = vec2(wetNoise(world / vec2(3.0, 1.6) + u_time * 1.9), wetNoise(world / vec2(3.4, 1.8) - u_time * 1.6)) - 0.5;
  float gleam = gleamAt(world, ripple, u_time);
  vec3 mirrored = max(lampsBeside(area + vec2(ripple.x * 6.0, -9.0 - ripple.y * 14.0)), 0.7 * lampsBeside(area + vec2(ripple.x * 9.0, -24.0 - ripple.y * 20.0)));
  return color * (1.0 - 0.32 * wet) + wet * (cold * (0.04 + 0.1 * gleam) + mirrored * (0.05 + 0.24 * gleam));
}
`;

export { WET_LOOK };
