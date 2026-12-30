/* @layer bridge-wasm @kind data */
import { CLOUD_SHADE } from './cloud-shade';
import { WEATHER_HEAD } from './weather-head';

const CLOUD_SKY_FRAG = `${WEATHER_HEAD}${CLOUD_SHADE}
void main() {
  float shade = cloudShade(v_at + u_world);
  o_color = vec4(vec3(1.0 - 0.24 * shade), 1.0 - 0.08 * shade);
}
`;

export { CLOUD_SKY_FRAG };
