/* @layer bridge-wasm @kind data */
const TINT_VIEW_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_tint;
uniform sampler2D u_tint;
uniform vec2 u_view;
uniform vec2 u_size;
void main() {
  vec2 area = v_at + u_view;
  bool isOutside = any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_size));
  o_tint = isOutside ? vec4(0.0) : vec4(texture(u_tint, area / u_size).rgb, 1.0);
}
`;

export { TINT_VIEW_FRAG };
