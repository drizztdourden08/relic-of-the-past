/* @layer bridge-wasm @kind data */
import { WIND_GLSL } from '../../wind-now';

const STILL_GROWTH = `
const int SPREAD = 1;
ivec2 areaPlace() { return ivec2(v_at); }
vec4 swayAt(ivec2 root, ivec2 cell, float share) { return vec4(0.0); }
void grow(int tone, int depth) { putRaised(tone); }
`;

const LIVING_GROWTH = `${WIND_GLSL}
const int SPREAD = 3;
uniform vec2 u_shift;
uniform sampler2D u_press;
uniform vec2 u_cells;
uniform float u_cell;
uniform float u_seconds;
uniform float u_isHigh;

ivec2 areaPlace() {
  ivec2 at = ivec2(v_at) + ivec2(u_shift);
  if (at != inside(at)) discard;
  return at;
}

vec4 swayAt(ivec2 root, ivec2 cell, float share) {
  vec3 wind = windAt(vec2(root));
  float speed = length(wind.xy), most = 4.6 * pow(speed, 0.55);
  vec2 way = speed > 0.001 ? wind.xy / speed : vec2(0.0), press = texture(u_press, (vec2(root) + 0.5) / (u_cell * u_cells)).xy;
  float flutter = sin(u_seconds * 5.0 + chance(cell, 132) * 6.283) * (0.2 + 0.6 * wind.z) * min(1.0, speed * 2.0);
  float held = clamp(1.0 - length(press) / 6.0, 0.0, 1.0), lower = max(0.0, way.y) * most * 0.35 + max(0.0, most - 5.0) - max(0.0, -way.y) * most * 0.2;
  return vec4(((way.x * most + flutter) * held + press.x) * share, length(press) * share, most > 1.0 ? wind.z * held : 0.0, lower * held * share);
}

void grow(int tone, int depth) { o_color = vec4(float(tone + 1) / 255.0, float(depth) / 255.0, u_isHigh, 1.0); }
`;

export { LIVING_GROWTH, STILL_GROWTH };
