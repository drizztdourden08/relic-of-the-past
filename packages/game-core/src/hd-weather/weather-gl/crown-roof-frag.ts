/* @layer bridge-wasm @kind data */
import { CANOPY_LIGHT } from './canopy-light';
import { WEATHER_HEAD } from './weather-head';

const CROWN_ROOF_FRAG = `${WEATHER_HEAD}${CANOPY_LIGHT}
const float NEARER = 1.14;
const vec2 HIGHER = vec2(18.0, 31.0);
const vec2 LEAF = vec2(8.5, 7.5);
const float EDGE = 25.0;

vec3 leafAt(vec2 at) {
  vec2 cell = floor(at / LEAF), own = cell;
  float first = 99.0, second = 99.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down)), root = (beside + 0.15 + 0.7 * vec2(hash(beside + 3.0), hash(beside + 19.0))) * LEAF;
      float way = hash(beside + 71.0) * 3.1416;
      vec2 off = at - root;
      off = vec2(off.x * cos(way) + off.y * sin(way), off.y * cos(way) - off.x * sin(way));
      float far = abs(off.x) * 0.62 + abs(off.y) * 1.3 + 2.2 * hash(beside + 57.0);
      if (far < first) { second = first; first = far; own = beside; }
      else second = min(second, far);
    }
  }
  return vec3(hash(own + 41.0), second - first, first);
}

void main() {
  vec2 sway = vec2(sin(u_time * 0.34), cos(u_time * 0.27)) * vec2(2.6, 1.5), world = floor(v_at + u_world * NEARER + HIGHER + sway) + 0.5;
  vec3 leaf = leafAt(world);
  float under = crownMass(world) + 15.0 * (noise(world / vec2(14.0, 12.0)) - 0.5) + 9.0 * (leaf.x - 0.5);
  if (under < EDGE) { o_color = vec4(0.0); return; }
  float rim = 1.0 - smoothstep(EDGE, EDGE + 16.0, under), lit = clamp(leaf.x * 0.6 + rim * 0.55 - leaf.z * 0.05, 0.0, 1.0);
  vec3 color = mix(vec3(0.05, 0.13, 0.08), vec3(0.24, 0.43, 0.17), floor(lit * 4.0 + 0.5) / 4.0);
  if (leaf.y < 0.7) color *= 0.62;
  vec2 off = (v_at - u_frame * 0.5) / u_frame;
  float share = mix(0.26, 0.6, smoothstep(0.04, 0.24, dot(off, off) * 1.8)) * u_canopy * u_open;
  o_color = vec4(color * share, share);
}
`;

export { CROWN_ROOF_FRAG };
