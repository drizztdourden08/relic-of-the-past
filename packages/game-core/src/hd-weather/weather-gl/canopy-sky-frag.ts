/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { weatherHead } from './weather-head';

const CANOPY_SKY_FRAG = `${weatherHead(true)}${CANOPY_LIGHT}
uniform sampler2D u_marks;
uniform vec2 u_area;
uniform vec2 u_size;
const float ON_TREETOPS = 0.55;

void main() {
  float leaves = texture(u_marks, clamp((v_at + u_area) / u_size, 0.0, 1.0)).r;
  float spots = canopySpots(v_at) * mix(1.0, ON_TREETOPS, leaves);
  vec3 sun = mix(vec3(0.1, 0.16, 0.1), vec3(1.0, 0.98, 0.9), spots);
  o_color = mix(vec4(1.0), vec4(sun, 0.68 + 0.2 * spots), u_canopy);
}
`;

export { CANOPY_SKY_FRAG };
