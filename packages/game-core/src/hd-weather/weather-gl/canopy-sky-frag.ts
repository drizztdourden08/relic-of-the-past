/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { weatherHead } from './weather-head';

const CANOPY_SKY_FRAG = `${weatherHead(true)}${CANOPY_LIGHT}
void main() {
  float spots = canopySpots(v_at);
  vec3 sun = mix(vec3(0.05, 0.1, 0.05), vec3(1.0, 0.98, 0.9), spots);
  o_color = mix(vec4(1.0), vec4(sun, 0.5 + 0.2 * spots), u_canopy);
}
`;

export { CANOPY_SKY_FRAG };
