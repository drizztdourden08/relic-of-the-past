/* @layer bridge-wasm @kind data */
import { LIT_ROOTED } from './lit-at';
import { WEATHER_HEAD } from './weather-head';
import { WET_POOLS } from './wet-pools';

const STORM_PICTURE_FRAG = `${WEATHER_HEAD}${LIT_ROOTED}${WET_POOLS}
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
  if (layer == 1u && u_shine > 0.0) {
    float wet = bareAt(art) * mix(0.3, 1.0, poolAt(world)) * u_shine;
    vec2 ripple = vec2(noise(world / vec2(3.0, 1.6) + u_time * 1.9), noise(world / vec2(3.4, 1.8) - u_time * 1.6)) - 0.5;
    float broken = smoothstep(0.32, 0.68, wetNoise(world / vec2(2.4, 1.5) + vec2(-u_time * 1.4, u_time * 2.3)));
    float gleam = gleamAt(world, ripple, u_time) * (0.35 + 0.65 * broken);
    color = color * (1.0 - 0.26 * wet) + min(light, vec3(0.6)) * wet * (0.02 + 0.06 * gleam) * vec3(0.92, 0.96, 1.04);
  }
  o_color = vec4(sqrt(color), 1.0) * u_share;
}
`;

export { STORM_PICTURE_FRAG };
