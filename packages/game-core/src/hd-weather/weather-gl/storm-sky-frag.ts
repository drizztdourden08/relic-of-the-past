/* @layer bridge-wasm @kind data */
import { weatherHead } from './weather-head';

const STORM_SKY_FRAG = `${weatherHead(true)}
uniform float u_dark;
uniform vec2 u_through;

void main() {
  vec2 world = v_at + u_world;
  vec2 drift = u_drift * 1.7;
  float bank = noise((world - drift) / 170.0) * 0.65 + noise((world - drift * 1.3) / 74.0 + 5.0) * 0.35;
  vec2 through = mix(vec2(1.0), u_through * (0.76 + 0.48 * bank), u_dark);
  o_color = vec4(vec3(through.x), through.y);
}
`;

export { STORM_SKY_FRAG };
