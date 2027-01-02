/* @layer bridge-wasm @kind data */
const SEASON_HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform usampler2D u_marks;
uniform usampler2D u_entries;
uniform sampler2D u_palette;
uniform float u_veil;
uniform vec2 u_view;
uniform vec2 u_home;
uniform vec2 u_size;
uniform float u_isFirst;
uniform float u_isBare;
uniform float u_isDark;
uniform float u_bright;
uniform float u_autumn;
uniform float u_spring;
uniform vec3 u_gain;
uniform vec3 u_shade;
uniform float u_saturation;
uniform vec4 u_plants[4];
uniform vec4 u_plantOwn[4];
const int CROWN = 1;
const int SHRUB = 2;
const int BUSH = 3;
const int HEDGE = 4;
const int GRASS = 5;
const uint CROWN_ROW = 4u;
const uint GROUND = 1u;
const uint GROUND_OVER = 2u;
const uint OVERLAY = 3u;
const uint HUD = 4u;
const uint GAP = 5u;
const uint BODY = 6u;

struct Spot { vec3 color; float light; float top; ivec2 world; int sort; vec3 own; float sunny; bool isOpen; };

uint mixBits(uint value) {
  value ^= value >> 16; value *= 0x7feb352du;
  value ^= value >> 15; value *= 0x846ca68bu;
  return value ^ (value >> 16);
}
float chance(ivec2 at, int turn) {
  uint first = mixBits(uint(at.y) * 0x85ebca77u + uint(turn) * 0xc2b2ae3du);
  return float(mixBits(uint(at.x) * 0x9e3779b1u ^ first) >> 8) / 16777216.0;
}
float drift(ivec2 at, float size, int turn) {
  vec2 place = vec2(at) / size, part = fract(place);
  ivec2 cell = ivec2(floor(place));
  part = part * part * (3.0 - 2.0 * part);
  float upper = mix(chance(cell, turn), chance(cell + ivec2(1, 0), turn), part.x);
  float lower = mix(chance(cell + ivec2(0, 1), turn), chance(cell + 1, turn), part.x);
  return mix(upper, lower, part.y);
}
float lightOf(vec3 color) { return dot(color, vec3(0.299, 0.587, 0.114)); }
float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }
`;

export { SEASON_HEAD };
