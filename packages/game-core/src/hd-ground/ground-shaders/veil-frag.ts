/* @layer bridge-wasm @kind data */
const VEIL_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform vec2 u_frame;
uniform float u_share;

void main() {
  o_color = vec4(texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / u_frame), 0).rgb, u_share);
}
`;

export { VEIL_FRAG };
