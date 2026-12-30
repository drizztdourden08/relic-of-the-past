/* @layer bridge-wasm @kind data */
import { CLOUD_SHADE } from './cloud-shade';
import { weatherHead } from './weather-head';

const CLOUD_SKY_FRAG = `${weatherHead(true)}${CLOUD_SHADE}
void main() {
  float shade = cloudShade(v_at + u_world);
  o_color = vec4(vec3(1.0 - 0.76 * shade), 1.0 - 0.14 * shade);
}
`;

export { CLOUD_SKY_FRAG };
