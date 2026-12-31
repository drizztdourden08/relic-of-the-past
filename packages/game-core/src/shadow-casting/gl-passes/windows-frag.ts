/* @layer bridge-wasm @kind data */
const WINDOWS_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_windows;
uniform highp usampler2D u_mask;
uniform sampler2D u_picture;
uniform float u_isIris;
uniform float u_bright;
uniform vec2 u_frame;
uniform vec2 u_sheet;
uniform vec4 u_patch;
uniform float u_row;
uniform float u_core;
uniform float u_halo;
uniform float u_glint;
uniform float u_onBody;
uniform vec2 u_way;
uniform vec2 u_shift;
uniform float u_time;

void main() {
  uint kind = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  vec2 inside = v_at - u_patch.xy;
  if (kind == 4u || any(lessThan(inside, vec2(0.5))) || any(greaterThan(inside, u_patch.zw - 0.5))) { o_color = vec4(0.0); return; }
  vec3 game = texture(u_picture, v_at / u_frame).rgb;
  float isShown = u_isIris < 0.5 ? 1.0 : step(0.004, max(game.r, max(game.g, game.b)));
  float behind = (kind == 6u ? u_onBody : 1.0) * isShown * u_bright;
  vec4 core = texture(u_windows, (inside + vec2(0.0, u_row)) / u_sheet);
  vec2 around = clamp(inside - u_shift, vec2(0.5), u_patch.zw - 0.5);
  vec3 halo = texture(u_windows, (around + vec2(u_sheet.x * 0.5, u_row)) / u_sheet).rgb;
  float band = sin(dot(inside, u_way) * 0.22 + u_time * 0.35);
  float glint = u_glint * core.a * core.a * smoothstep(0.86, 1.0, band);
  o_color = vec4((core.rgb * u_core + halo * u_halo + glint) * behind, 0.0);
}
`;

export { WINDOWS_FRAG };
