/* @layer bridge-wasm @kind data */
const STILL_GROWTH = `
const int SPREAD = 1;
ivec2 areaPlace() { return ivec2(v_at); }
vec3 swayAt(ivec2 root, ivec2 cell, float share) { return vec3(0.0); }
void grow(int tone, int depth) { put(tone); }
`;

const LIVING_GROWTH = `
const int SPREAD = 3;
const vec2 WIND_WAY = vec2(0.94, 0.34);
uniform vec2 u_shift;
uniform sampler2D u_press;
uniform vec2 u_cells;
uniform float u_cell;
uniform float u_blow;
uniform float u_travel;
uniform float u_seconds;
uniform float u_isHigh;

ivec2 areaPlace() {
  ivec2 at = ivec2(v_at) + ivec2(u_shift);
  if (at != inside(at)) discard;
  return at;
}

float flow(vec2 at, float size, int turn) {
  vec2 place = at / size, part = fract(place);
  ivec2 cell = ivec2(floor(place));
  part = part * part * (3.0 - 2.0 * part);
  float upper = mix(chance(cell, turn), chance(cell + ivec2(1, 0), turn), part.x);
  float lower = mix(chance(cell + ivec2(0, 1), turn), chance(cell + 1, turn), part.x);
  return mix(upper, lower, part.y);
}

vec3 swayAt(ivec2 root, ivec2 cell, float share) {
  vec2 place = vec2(root) - WIND_WAY * u_travel;
  float gust = smoothstep(0.32, 0.8, flow(place, 74.0, 130) * 0.68 + flow(place * 1.6, 41.0, 131) * 0.32);
  float flutter = sin(u_seconds * 2.6 + chance(cell, 132) * 6.283) * (0.35 + 0.65 * gust);
  float wind = u_blow * (0.6 + 4.6 * gust + 0.8 * flutter);
  vec2 press = texture(u_press, (vec2(root) + 0.5) / (u_cell * u_cells)).xy;
  float held = clamp(1.0 - length(press) / 6.0, 0.0, 1.0);
  return vec3((wind * held + press.x) * share, length(press) * share, gust * held);
}

void grow(int tone, int depth) { o_color = vec4(float(tone + 1) / 255.0, float(depth) / 255.0, u_isHigh, 1.0); }
`;

export { LIVING_GROWTH, STILL_GROWTH };
