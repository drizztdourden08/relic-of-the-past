/* @layer bridge-wasm @kind data */
const COVER_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec2 u_frame;

void main() {
  uint layer = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  o_color = vec4(layer == 4u ? texture(u_picture, v_at / u_frame).rgb : vec3(0.0), 1.0);
}
`;

export { COVER_FRAG };
