/* @layer bridge-wasm @kind data */
import { WIND_GLSL } from '../../wind-now';

const STILL_GROWTH = `
const int SPREAD = 1;
bool isBehind(ivec2 world, ivec2 root) { return false; }
ivec2 areaPlace() { return ivec2(v_at); }
vec4 swayAt(ivec2 root, ivec2 cell, float share) { return vec4(0.0); }
vec3 bladeAt(ivec2 at, ivec2 root, int high, float lean, float sway) { return leaf(at, root, high, 3, lean); }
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

float rippleAt(vec2 world) {
  float side = world.x * -u_windWay.y + world.y * u_windWay.x;
  float along = (dot(world - u_windMiddle, u_windWay) + 24.0 * sin(side / 83.0) + 11.0 * sin(side / 34.0 + 1.3) + 5.0 * sin(side / 13.0)) / u_windSize.x;
  return sin(12.566371 * (u_windPhase.z - along * 2.7));
}

bool isBehind(ivec2 world, ivec2 root) {
  return isHidingAt(world) && isHidingAt(ivec2(world.x, root.y));
}

vec4 swayAt(ivec2 root, ivec2 cell, float share) {
  vec3 wind = windAt(vec2(root));
  float speed = length(wind.xy), ripple = rippleAt(vec2(root) + chance(cell, 132) * 9.0);
  float bend = min(11.0, 5.4 * pow(speed, 0.8)) * (0.72 + 0.4 * ripple);
  vec2 way = speed > 0.001 ? wind.xy / speed : vec2(0.0), press = texture(u_press, (vec2(root) + 0.5) / (u_cell * u_cells)).xy;
  float held = clamp(1.0 - length(press) / 6.0, 0.0, 1.0), rock = ripple * min(0.9, 0.45 + u_windSize.y);
  float shiver = sin(u_seconds * 9.0 + chance(cell, 135) * 6.283) * min(0.9, bend * 0.12);
  float drop = bend * (way.y < 0.0 ? 1.0 + way.y * 0.6 : 1.0 + way.y * 0.3);
  return vec4(((way.x * bend + rock + shiver) * held + press.x) * share, length(press) * share, clamp(bend / 6.0, 0.0, 1.0) * held, drop * held * share);
}

vec3 bladeAt(ivec2 at, ivec2 root, int high, float lean, float sway) {
  vec3 plain = leaf(at, root, high, 3, lean);
  int up = root.y - at.y;
  if (plain.x >= 0.0 || abs(sway) < 1.5 || up < 1 || up >= high) return plain;
  float whole = float(max(high - 1, 1)), share = float(up) / whole, under = float(up - 1) / whole;
  int here = int(floor(lean * share * share + 0.5)), before = int(floor(lean * under * under + 0.5)), column = at.x - root.x;
  return column >= min(here, before) && column <= max(here, before) ? vec3(share, 1.0, 3.0) : plain;
}

void grow(int tone, int depth) { o_color = vec4(float(tone + 1) / 255.0, float(depth) / 255.0, u_isHigh, 1.0); }
`;

export { LIVING_GROWTH, STILL_GROWTH };
