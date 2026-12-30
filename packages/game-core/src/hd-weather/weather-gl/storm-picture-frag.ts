/* @layer bridge-wasm @kind data */
import { GROUND_KIND } from './ground-kind';
import { LIT_ROOTED } from './lit-at';
import { WEATHER_HEAD } from './weather-head';
import { WET_POOLS, WET_SOIL } from './wet-pools';

const STORM_PICTURE_FRAG = `${WEATHER_HEAD}${LIT_ROOTED}${GROUND_KIND}${WET_POOLS}
uniform float u_shine;
uniform float u_share;
const float FIGURE_LIFT = 0.17;
const vec3 STORM_GREY = vec3(0.92, 1.0, 1.12);

vec3 artAt(vec2 frame) {
  vec2 texels = vec2(textureSize(u_picture, 0));
  vec2 at = frame * texels / u_frame - 0.5;
  float share = max(1.0, u_zoom * u_frame.x / texels.x);
  vec2 between = clamp((fract(at) - 0.5) * share + 0.5, 0.0, 1.0);
  return texture(u_picture, (floor(at) + 0.5 + between) / texels).rgb;
}

vec3 artNear(vec2 frame) { return texture(u_picture, frame / u_frame).rgb; }
float openCell(vec2 world) { return onLand(world) && groundKind(world) == 0u ? 1.0 : 0.0; }
float openAround(vec2 world) {
  vec2 cell = floor(world / 8.0 - 0.5) * 8.0 + 4.0, between = (world - cell) / 8.0;
  float upper = mix(openCell(cell), openCell(cell + vec2(8.0, 0.0)), between.x);
  float lower = mix(openCell(cell + vec2(0.0, 8.0)), openCell(cell + 8.0), between.x);
  return smoothstep(0.5, 1.0, mix(upper, lower, between.y));
}
float flatness(vec2 world) { return min(openAround(world), min(openAround(world - vec2(0.0, 6.0)), openAround(world + vec2(0.0, 6.0)))); }
${WET_SOIL}
void main() {
  vec3 art = artAt(v_at);
  uint layer = layerAt(v_at);
  if (isBare(layer)) { o_color = vec4(art, 1.0) * u_share; return; }
  vec2 world = v_at + u_world;
  vec3 paint = art * art;
  vec3 light = litAt(v_at);
  if (layer == 6u) light += FIGURE_LIFT * u_shine * (vec3(1.0) - min(light, vec3(1.0)));
  vec3 color = paint * light;
  float dim = u_shine * (1.0 - smoothstep(0.3, 0.9, max(light.r, max(light.g, light.b))));
  color = mix(color, dot(color, vec3(0.3, 0.55, 0.15)) * STORM_GREY, (layer == 6u ? 0.12 : 0.34) * dim);
  if (u_shine > 0.0 && layer != 6u) {
    float soil = soilAt(v_at);
    color = withPuddle(damped(color, soil, u_shine), min(light, vec3(0.6)) * vec3(0.006, 0.008, 0.011), world, soil * u_shine * flatness(world));
  }
  o_color = vec4(sqrt(color), 1.0) * u_share;
}
`;

export { STORM_PICTURE_FRAG };
