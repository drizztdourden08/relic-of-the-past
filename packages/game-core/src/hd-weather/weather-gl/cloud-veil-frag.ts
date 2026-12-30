/* @layer bridge-wasm @kind data */
import { CLOUD_SHADE } from './cloud-shade';
import { WEATHER_HEAD } from './weather-head';

const CLOUD_VEIL_FRAG = `${WEATHER_HEAD}${CLOUD_SHADE}
uniform float u_share;

void main() {
  o_color = vec4(0.0);
  if (isBare(layerAt(v_at))) return;
  float shade = cloudShade(v_at + u_world) * u_share * u_open;
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0;
  float veil = max(0.0, u_deep * shade + grain * step(0.002, shade));
  o_color = vec4(vec3(0.0), veil);
}
`;

export { CLOUD_VEIL_FRAG };
