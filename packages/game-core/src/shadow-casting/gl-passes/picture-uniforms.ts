/* @layer bridge-wasm @kind data */
const PICTURE_UNIFORMS = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform highp sampler2D u_surface;
uniform sampler2D u_marks;
uniform sampler2D u_light;
uniform sampler2D u_lamps;
uniform sampler2D u_shade;
uniform sampler2D u_casts;
uniform sampler2D u_live;
uniform sampler2D u_paint;
uniform sampler2D u_relief;
uniform sampler2D u_sky;
uniform sampler2D u_flashLight;
uniform sampler2D u_tint;
uniform sampler2D u_soft;
uniform sampler2D u_glow;
uniform vec4 u_cast[49];
uniform vec4 u_castLight[49];
uniform vec2 u_doors;
uniform vec3 u_flash;
uniform vec3 u_flashWay;
uniform vec4 u_from;
uniform vec4 u_drawn;
uniform float u_isIris;
uniform vec4 u_other;
uniform vec4 u_meets;
uniform float u_gap;
uniform vec2 u_view;
uniform vec2 u_home;
uniform vec2 u_frame;
uniform vec2 u_size;
uniform float u_zoom;
uniform float u_time;
uniform float u_sway;
uniform float u_dusk;
uniform float u_strength;
uniform float u_isGone;
uniform vec3 u_sun;
uniform vec2 u_rayWay;
uniform vec3 u_sunColor;
uniform vec3 u_shadeColor;
uniform vec4 u_grade;
uniform vec3 u_parts;
uniform float u_landFeet;
uniform vec2 u_crownWay;
uniform vec2 u_skyWay;
uniform float u_windMore;
uniform vec4 u_air;
uniform vec4 u_circle;
uniform vec4 u_more;

float hash(vec2 at) { return fract(sin(dot(at, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 at) {
  vec2 cell = floor(at);
  vec2 f = fract(at);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), f.x), f.y);
}
`;

export { PICTURE_UNIFORMS };
