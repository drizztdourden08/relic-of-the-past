/* @layer bridge-wasm @kind data */
const RIBBON_MASKS_FRAG = `
precision highp float;
varying vec2 v_uv; varying vec3 v_side; varying vec2 v_at;
uniform sampler2D u_cover; uniform vec2 u_coverAt; uniform float u_coverSide;
uniform sampler2D u_hud; uniform vec2 u_hudAt;
uniform sampler2D u_layers; uniform vec4 u_view; uniform float u_hasLayers;
float masked(sampler2D mask, vec2 p) {
  if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return 0.0;
  return texture2D(mask, p).r;
}
float layerAt(vec2 at) { return floor(texture2D(u_layers, (at - u_view.xy) / u_view.zw).r * 255.0 + 0.5); }
float covered(vec2 at) {
  if (u_hasLayers > 0.5) return layerAt(at) == 2.0 ? 1.0 : 0.0;
  return u_coverSide < 1.0 ? 0.0 : masked(u_cover, (at - u_coverAt) / u_coverSide);
}
float underHud(vec2 at) {
  if (u_hasLayers > 0.5) return layerAt(at) > 3.0 ? 1.0 : 0.0;
  return masked(u_hud, (at - u_hudAt) / vec2(256.0, 64.0));
}
`;

export { RIBBON_MASKS_FRAG };
