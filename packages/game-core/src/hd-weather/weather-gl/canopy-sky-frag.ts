/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { WEATHER_HEAD } from './weather-head';

const CANOPY_SKY_FRAG = `${WEATHER_HEAD}${CANOPY_LIGHT}
void main() {
  vec2 wood = canopySpots(v_at);
  vec3 sun = mix(vec3(0.12, 0.18, 0.13) * (1.0 - 0.45 * wood.y), vec3(1.0, 0.98, 0.92), wood.x);
  float sky = mix(0.6 - 0.2 * wood.y, 1.0, wood.x);
  o_color = mix(vec4(1.0), vec4(sun, sky), u_canopy);
}
`;

export { CANOPY_SKY_FRAG };
