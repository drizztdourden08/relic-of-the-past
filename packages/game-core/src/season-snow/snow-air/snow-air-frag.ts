/* @layer bridge-wasm @kind data */
import { SNOW_HEAD } from '../snow-paint/snow-head';

const SNOW_AIR_FRAG = `${SNOW_HEAD}
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform sampler2D u_lit;
uniform usampler2D u_mask;
uniform vec2 u_frame;
uniform vec2 u_world;
uniform float u_time;
uniform float u_sun;
uniform float u_ember;
uniform float u_strength;
const vec3 GREY = vec3(0.3, 0.55, 0.15);
const vec3 COLD_TINT = vec3(0.9, 0.99, 1.16);
const vec3 ASH_TINT = vec3(1.0, 1.01, 1.06);

vec4 over(vec4 below, vec3 color, float share) { return below * (1.0 - share) + vec4(color, 1.0) * share; }

vec4 snowAir(vec3 seen, ivec2 world, bool isBright) {
  float grey = dot(seen, GREY), warm = clamp((seen.r - seen.b) * 4.0, 0.0, 1.0);
  vec4 air = over(vec4(0.0), vec3(grey) * COLD_TINT, 0.5 * smoothstep(0.86, 0.45, grey) * (1.0 - warm));
  if (!isBright || u_sun <= 0.0 || grey <= 0.72 || chance(world, 9) <= 0.9925) return air;
  float when = fract(chance(world, 7) + u_time * (0.1 + chance(world, 8) * 0.12));
  return when < 0.14 ? over(air, vec3(1.0), sin(when / 0.14 * 3.1416) * u_sun) : air;
}

float emberAt(ivec2 world) {
  float heat = 0.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int across = -1; across <= 1; across += 1) {
      ivec2 place = world + ivec2(across, down);
      if (chance(place, 12) < 0.9988) continue;
      float beat = max(0.0, sin(u_time * (0.5 + chance(place, 13)) + chance(place, 14) * 6.3));
      heat = max(heat, u_ember * beat * beat * (across == 0 && down == 0 ? 1.0 : across == 0 || down == 0 ? 0.2 : 0.08));
    }
  }
  return heat;
}

vec4 ashAir(vec3 seen, ivec2 world, float veil) {
  float grey = dot(seen, GREY), day = 1.0 - smoothstep(0.25, 0.8, u_ember);
  vec4 air = over(vec4(0.0), vec3(grey) * ASH_TINT, 0.55 * day * veil);
  return veil > 0.8 ? over(air, vec3(1.0, 0.5, 0.2), emberAt(world)) : air;
}

void main() {
  o_color = vec4(0.0);
  ivec2 cell = ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0));
  uint layer = texelFetch(u_mask, cell, 0).r;
  vec4 art = texelFetch(u_picture, ivec2(clamp(v_at, vec2(0.0), u_frame - 0.01) * vec2(textureSize(u_picture, 0)) / u_frame), 0);
  int mark = int(round((1.0 - art.a) * 255.0));
  if (mark == 0 || layer == 4u || layer == 5u) return;
  vec3 seen = sqrt(clamp(art.rgb * art.rgb * texture(u_lit, v_at / u_frame).rgb * 2.0, 0.0, 1.0));
  ivec2 world = cell + ivec2(floor(u_world));
  float veils[4] = float[4](0.38, 0.62, 0.84, 0.96);
  o_color = (mark < 4 ? snowAir(seen, world, mark == 2) : ashAir(seen, world, veils[min(mark - 4, 3)])) * u_strength;
}
`;

export { SNOW_AIR_FRAG };
