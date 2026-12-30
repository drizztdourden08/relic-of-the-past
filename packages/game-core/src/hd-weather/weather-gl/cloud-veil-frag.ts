/* @layer bridge-wasm @kind data */
import { CLOUD_SHADE } from './cloud-shade';
import { weatherHead } from './weather-head';

const CLOUD_VEIL_FRAG = `${weatherHead(true)}${CLOUD_SHADE}
uniform float u_share;

void main() {
  o_color = vec4(0.0);
  if (isBare(layerAt(v_at))) return;
  float shade = cloudShade(v_at + u_world) * u_share * u_open;
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0;
  float veil = max(0.0, 0.3 * shade + grain * step(0.002, shade));
  vec3 tint = mix(vec3(0.02, 0.05, 0.16), vec3(0.09, 0.03, 0.14), u_gloom);
  o_color = vec4(tint * veil, veil);
}
`;

export { CLOUD_VEIL_FRAG };
