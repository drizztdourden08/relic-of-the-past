/* @layer bridge-wasm @kind data */
import { WEATHER_HEAD } from '../weather-gl';
import { GROVE_GLEAM } from './grove-gleam';
import { GROVE_MOTES } from './grove-motes';

const GROVE_LOOK_FRAG = `${WEATHER_HEAD}
uniform vec3 u_sword;
uniform float u_night;
uniform float u_gleam;
uniform float u_share;
uniform sampler2D u_beside;
const vec3 GREY = vec3(0.3, 0.55, 0.15);
${GROVE_MOTES}${GROVE_GLEAM}
vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

vec3 byHour(vec3 day, vec3 night, vec3 dusk) {
  float between = 4.0 * u_night * (1.0 - u_night);
  return mix(mix(day, night, u_night), dusk, 0.6 * between * between);
}

vec3 withMist(vec3 color, vec2 world, vec3 sun, float beams, float ground) {
  float low = noise((world - vec2(u_time * 3.1, 0.0)) / vec2(88.0, 27.0)) * 0.55 + noise((world + vec2(u_time * 2.0, u_time * 0.6)) / vec2(39.0, 13.0)) * 0.45;
  float trunks = smoothstep(60.0, 150.0, abs(world.x - 120.0)) * 0.85 + 0.15;
  float mist = smoothstep(0.36, 0.86, low) * trunks * 0.5;
  vec3 haze = mix(vec3(0.035, 0.075, 0.085), vec3(0.018, 0.04, 0.1), u_night) + sun * (beams * 0.34 + ground * 0.16);
  return mix(color, haze * u_open, mist * 0.62);
}

vec3 withRays(vec3 color, vec3 paint, float beams, float lead) {
  vec3 scatter = byHour(vec3(0.98, 0.93, 0.56), vec3(0.42, 0.68, 1.0), vec3(1.0, 0.66, 0.5));
  vec3 heart = byHour(vec3(1.0, 0.87, 0.5), vec3(0.62, 0.84, 1.0), vec3(1.0, 0.68, 0.46));
  float side = max(0.0, beams - lead), tall = 1.0 - 0.35 * smoothstep(0.0, 1.0, v_at.y / u_frame.y), pale = dot(paint, vec3(0.33));
  color += scatter * side * side * mix(0.21, 0.23, u_night) * tall * (1.0 - 0.5 * pale) * u_open;
  color += (scatter * side * mix(0.04, 0.05, u_night) + heart * lead * mix(0.31, 0.29, u_night) * (1.0 - 0.35 * pale)) * u_open;
  return color * mix(vec3(1.0), vec3(1.06, 1.02, 0.94), beams * (1.0 - u_night));
}

void main() {
  bool isBeside = isPast(v_at), goesOn = u_goesOn > 0.5;
  vec3 art = isBeside && goesOn ? texture(u_beside, v_at / u_frame).rgb : artAt(isBeside ? v_at : clamp(v_at, u_drawn.xy + 0.5, u_drawn.zw - 0.5));
  uint layer = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  if (layer == 4u || (!goesOn && (layer == 5u || isBeside))) { o_color = vec4(art, 1.0) * u_share; return; }
  vec2 world = v_at + u_world, middle = v_at / u_frame - 0.5, away = (world - u_sword.xy) * vec2(1.0, 1.15);
  vec3 air = texture(u_lit, v_at / u_frame).rgb * 2.5, sun = byHour(vec3(1.0, 0.84, 0.46), vec3(0.46, 0.7, 1.0), vec3(1.0, 0.62, 0.42));
  float beams = air.x * (1.0 - 0.45 * u_rain), ground = air.y * (1.0 - 0.4 * u_rain), halo = exp(-dot(away, away) / 2600.0) * u_sword.z;
  vec3 light = byHour(vec3(0.075, 0.2, 0.27), vec3(0.04, 0.085, 0.2), vec3(0.085, 0.12, 0.24)) * (1.0 - 0.42 * smoothstep(0.12, 0.62, dot(middle, middle) * 1.9));
  light += sun * (ground * mix(1.75, 0.95, u_night) + beams * mix(0.52, 0.34, u_night) + halo * mix(0.34, 0.42, u_night));
  vec3 paint = art * art, color = paint * light;
  color = mix(vec3(dot(color, GREY)), color, 1.12);
  color = withRays(withMist(color, world, sun, beams, ground), paint, beams, air.z);
  color = withMotes(color, world, beams);
  if (u_gleam > 0.5) color = withGleam(color, world, layer, sun);
  color = color / (1.0 + max(vec3(0.0), color - 0.72) * 0.85);
  o_color = vec4(sqrt(clamp(color, 0.0, 1.0)) + (hash(floor(v_at * u_zoom)) - 0.5) / 255.0, 1.0) * u_share;
}
`;

export { GROVE_LOOK_FRAG };
