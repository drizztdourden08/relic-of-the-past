/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { WEATHER_HEAD } from './weather-head';

const CANOPY_SKY_FRAG = `${WEATHER_HEAD}${CANOPY_LIGHT}
void main() {
  float spots = canopySpots(v_at);
  vec3 sun = mix(vec3(0.14, 0.2, 0.14), vec3(1.0, 0.98, 0.92), spots);
  o_color = mix(vec4(1.0), vec4(sun, 0.64 + 0.36 * spots), u_canopy);
}
`;

export { CANOPY_SKY_FRAG };
