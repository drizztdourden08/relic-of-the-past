/* @layer bridge-wasm @kind data */
import { WET_POOLS, WET_SOIL } from './wet-pools';

const WET_LOOK = `
uniform float u_story;
const vec3 WARM = vec3(1.06, 0.84, 0.58);
vec3 artNear(vec2 frame) { return texture(u_picture, (floor(frame) + 0.5 - u_from.xy) / u_from.zw).rgb; }
${WET_POOLS}${WET_SOIL}
vec3 lampsBeside(vec2 area) {
  return texture(u_lamps, clamp(area / u_size, 0.0, 1.0)).rgb * 2.0 * u_more.x;
}

vec4 groundAt(vec2 area) { return texelFetch(u_surface, ivec2(clamp(area, vec2(0.0), u_size - 1.0)), 0); }

bool isWet(uint layer) { return u_wet + u_pools > 0.0 && layer <= 2u; }

float evenOver(vec2 area) {
  vec4 here = groundAt(area);
  float drop = max(abs(groundAt(area - vec2(0.0, 11.0)).y - here.y), abs(groundAt(area + vec2(0.0, 11.0)).y - here.y));
  return (1.0 - smoothstep(0.8, 2.4, drop)) * (1.0 - smoothstep(0.02, 0.12, dot(here.zw, here.zw)));
}

float levelness(vec2 area) {
  if (groundAt(area).x > 0.5) return 0.0;
  float even = 0.0;
  for (int step = -2; step <= 2; step += 1) even += evenOver(area + float(step) * 1.5);
  return even * 0.2;
}

float lowAt(vec2 area) {
  vec4 here = groundAt(area);
  bool isUpright = here.x < -0.5 || (here.x > 0.5 && dot(here.zw, here.zw) >= 0.6);
  return isUpright ? 0.0 : 1.0 - smoothstep(11.0, 13.0, here.x);
}

vec3 wetGround(vec3 color, vec3 cold, vec2 area, vec2 frame) {
  float soil = soilAt(frame), even = levelness(area) * soil * u_wet, open = max(u_story, lowAt(area));
  vec3 mirrored = cold + lampsBeside(area - vec2(0.0, 12.0)) * WARM * 0.6;
  return withPuddle(damped(color, soil, open) + lampsBeside(area) * WARM * 0.018 * even, mirrored, area + u_home);
}
`;

export { WET_LOOK };
