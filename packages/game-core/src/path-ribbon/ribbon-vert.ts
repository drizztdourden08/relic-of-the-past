/* @layer bridge-wasm @kind data */
const RIBBON_VERT = `
attribute vec2 a_at; attribute vec2 a_uv; attribute vec3 a_side;
uniform vec4 u_view;
varying vec2 v_uv; varying vec3 v_side; varying vec2 v_at;
void main() {
  v_uv = a_uv; v_side = a_side; v_at = a_at;
  vec2 p = (a_at - u_view.xy) / u_view.zw;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`;

export { RIBBON_VERT };
