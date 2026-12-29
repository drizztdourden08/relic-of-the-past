/* @layer bridge-wasm @kind data */
const RIBBON_MASKS_FRAG = `
precision highp float;
varying vec2 v_uv; varying vec3 v_side; varying vec2 v_at;
uniform sampler2D u_cover; uniform vec2 u_coverAt; uniform float u_coverSide;
uniform sampler2D u_hud; uniform vec2 u_hudAt;
float masked(sampler2D mask, vec2 p) {
  if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 0.0;
  return texture2D(mask, p).r;
}
float covered(vec2 at) { return u_coverSide < 1.0 ? 0.0 : masked(u_cover, (at - u_coverAt) / u_coverSide); }
float underHud(vec2 at) { return masked(u_hud, (at - u_hudAt) / vec2(256.0, 64.0)); }
`;

export { RIBBON_MASKS_FRAG };
