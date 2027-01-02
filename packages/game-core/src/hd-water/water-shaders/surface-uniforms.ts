/* @layer bridge-wasm @kind data */
const SURFACE_UNIFORMS = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform usampler2D u_entries;
uniform usampler2D u_kinds;
uniform sampler2D u_field;
uniform sampler2D u_open;
uniform sampler2D u_palette;
uniform sampler2D u_mirror;
uniform sampler2D u_falls;
uniform sampler2D u_things;
uniform usampler2D u_stamps;
uniform sampler2D u_ripples;
uniform vec4 u_tones[5];
uniform vec2 u_view;
uniform vec2 u_home;
uniform vec2 u_flow;
uniform vec2 u_skyWay;
uniform vec2 u_frame;
uniform vec4 u_drawn;
uniform vec2 u_size;
uniform float u_zoom;
uniform float u_time;
uniform float u_bright;
uniform float u_strength;
uniform float u_isFirst;
uniform float u_isScreen;
uniform float u_goesOn;
uniform float u_veil;
uniform float u_mixed;
uniform float u_hasRipples;
uniform float u_hasMirror;
uniform float u_still;
uniform float u_falling;
vec3 g_push = vec3(0.0);
uniform vec4 u_bodies[16];
uniform vec4 u_outlines[16];
uniform vec4 u_whirls[4];
uniform vec4 u_lights[8];
uniform vec2 u_moon;
uniform vec4 u_season;
const float DEPTH_STEPS = 7.0;
uniform float u_room;

const float GRAIN = 2.0;
const float EDGE_PX = 20.0;
const float MIRROR = 0.05;
const float RIPPLE_CELL = 2.0;
const vec2 RIPPLE_CELLS = vec2(512.0, 256.0);
vec3 tone(int kind) { return u_tones[kind].rgb; }
float hash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec2 at) {
  vec2 cell = floor(at);
  vec2 f = fract(at);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec4 across = fract((cell.xxxx + vec4(0.0, 1.0, 0.0, 1.0)) * 0.1031), down = fract((cell.yyyy + vec4(0.0, 0.0, 1.0, 1.0)) * 0.1031);
  vec4 sum = across * (down + 33.33) + down * (across + 33.33) + across * (across + 33.33);
  vec4 corners = fract((across + down + sum * 2.0) * (across + sum));
  vec2 sides = mix(corners.xz, corners.yw, f.x);
  return mix(sides.x, sides.y, f.y);
}
vec2 turned(vec2 at, float angle) { return vec2(at.x * cos(angle) - at.y * sin(angle), at.x * sin(angle) + at.y * cos(angle)); }
`;

export { SURFACE_UNIFORMS };
