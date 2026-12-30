/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { WEATHER_HEAD } from './weather-head';

const CANOPY_SKY_FRAG = `${WEATHER_HEAD}${CANOPY_LIGHT}
void main() {
  vec2 roof = canopyRoof(v_at + u_world);
  vec3 sun = mix(vec3(0.1, 0.16, 0.11), vec3(1.0, 0.98, 0.9), roof.x) * (1.0 - 0.25 * roof.y);
  float sky = mix(0.6, 1.0, roof.x) * (1.0 - 0.12 * roof.y);
  o_color = mix(vec4(1.0), vec4(sun, sky), u_canopy);
}
`;

export { CANOPY_SKY_FRAG };
