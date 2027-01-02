/* @layer bridge-wasm @kind data */
const SHOW_HEAD = `
in vec2 v_at;
uniform sampler2D u_picture;
uniform sampler2D u_depth;
uniform sampler2D u_look;
uniform usampler2D u_mask;
uniform usampler2D u_entries;
uniform sampler2D u_palette;
uniform vec2 u_origin;
uniform vec2 u_home;
uniform vec2 u_size;
uniform vec4 u_bodies[64];
uniform vec4 u_tones[7];
uniform vec3 u_sun;
uniform vec3 u_gain;
uniform vec3 u_shade;
uniform float u_saturation;
uniform float u_amount;
uniform float u_isSnow;
uniform float u_isBare;
uniform float u_isFirst;
uniform float u_isMarked;
uniform float u_bright;
uniform float u_veil;
out vec4 o_color;
const uint GROUND_ROW = 2u;
const uint CROWN_ROW = 4u;
const uint PLANT_ROW = 6u;
const uint GROUND_LAYER = 1u;
const uint OVERLAY = 3u;
const uint HUD = 4u;
const uint GAP = 5u;
const uint BODY = 6u;
const int MEADOW = 0;
const int PAVED = 2;
const int TALL = 3;
const int FREE = 9;
const int TUFT_INK = 0x93;
const float TUFT_ROWS = 14.0;
const float NOWHERE = -5000.0;

struct Laid { vec3 color; float share; float mark; bool isLaid; };

vec4 snowAt(ivec2 at) { return texelFetch(u_depth, clamp(at, ivec2(0), textureSize(u_depth, 0) - 1), 0); }
vec4 lookAt(ivec2 at) { return texelFetch(u_look, clamp(at + ivec2(u_origin), ivec2(0), ivec2(u_size) - 1), 0) * 255.0; }
vec3 toneColor(int tone) { return u_tones[tone].rgb; }
vec3 seasoned(vec3 color) {
  float grey = dot(color, vec3(0.299, 0.587, 0.114));
  return clamp(mix(vec3(grey), color, u_saturation) * u_gain * mix(u_shade, vec3(1.0), smoothstep(0.1, 0.65, grey)), 0.0, 1.0);
}
Laid bare() { return Laid(vec3(0.0), 0.0, 0.0, false); }
`;

export { SHOW_HEAD };
