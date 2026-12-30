/* @layer bridge-wasm @kind data */
import { CLOUD_SHADE } from './cloud-shade';
import { WEATHER_HEAD } from './weather-head';

const CLOUD_SKY_FRAG = `${WEATHER_HEAD}${CLOUD_SHADE}
const vec2 GRADED = vec2(1.85, 1.12);

void main() {
  float left = pow(1.0 - u_deep * cloudShade(v_at + u_world), GRADED.x - GRADED.y * u_deep);
  o_color = vec4(left * left);
}
`;

export { CLOUD_SKY_FRAG };
