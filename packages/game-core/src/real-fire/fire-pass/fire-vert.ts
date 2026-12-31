/* @layer bridge-wasm @kind data */
const FIRE_VERT = `#version 300 es
in vec2 a_corner;
in vec4 a_box;
in vec4 a_root;
in vec4 a_shape;
in vec4 a_bed;
in vec4 a_hot;
in vec4 a_slot;
uniform vec2 u_view;
uniform vec2 u_frame;
out vec2 v_at;
flat out vec4 v_root;
flat out vec4 v_box;
flat out vec4 v_shape;
flat out vec4 v_bed;
flat out vec4 v_hot;
flat out vec4 v_slot;

void main() {
  v_at = mix(a_box.xy, a_box.zw, a_corner);
  v_root = a_root;
  v_box = a_box;
  v_shape = a_shape;
  v_bed = a_bed;
  v_hot = a_hot;
  v_slot = a_slot;
  gl_Position = vec4((v_at - u_view) / u_frame * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}
`;

export { FIRE_VERT };
