/* @layer bridge-wasm @kind data */
import { LIT_ROOTED } from './lit-at';
import { WEATHER_HEAD } from './weather-head';
import { WET_POOLS, WET_SOIL } from './wet-pools';

const STORM_PICTURE_FRAG = `${WEATHER_HEAD}${LIT_ROOTED}${WET_POOLS}
uniform float u_shine;
uniform float u_gloom;
uniform sampler2D u_standing;
uniform vec4 u_land;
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
${WET_SOIL}
float groundShare(vec2 world) {
  vec2 at = world - u_land.xy;
  if (u_land.z <= 0.0 || any(lessThan(at, vec2(0.0))) || any(greaterThanEqual(at, u_land.zw))) return 1.0;
  return texelFetch(u_standing, ivec2(at), 0).r > 0.0 ? 0.0 : 1.0;
}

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
  color = mix(color, dot(color, vec3(0.3, 0.55, 0.15)) * STORM_GREY, (layer == 6u ? 0.12 : 0.34) * dim + 0.2 * u_gloom);
  if (u_wet > 0.0 && layer != 6u) color = damped(color, soilAt(v_at), max(u_shine, groundShare(world)));
  if (layer != 6u) color = withPuddle(color, light, world);
  o_color = vec4(sqrt(color), 1.0) * u_share;
}
`;

export { STORM_PICTURE_FRAG };
