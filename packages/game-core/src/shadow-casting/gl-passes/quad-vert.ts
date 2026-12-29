/* @layer bridge-wasm @kind data */
const QUAD_VERT = `#version 300 es
in vec2 a_position;
uniform vec4 u_box;
uniform float u_flip;
out vec2 v_at;
void main() {
  vec2 unit = a_position * 0.5 + 0.5;
  v_at = mix(u_box.xy, u_box.zw, vec2(unit.x, mix(unit.y, 1.0 - unit.y, u_flip)));
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

export { QUAD_VERT };
