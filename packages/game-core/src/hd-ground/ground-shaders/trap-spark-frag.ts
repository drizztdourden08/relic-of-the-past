/* @layer bridge-wasm @kind data */
const TRAP_SPARK_FRAG = `#version 300 es
precision highp float;
precision highp int;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_palette;
uniform vec4 u_sparks[20];
uniform vec2 u_view;
uniform float u_bright;

void main() {
  vec2 at = floor(v_at) + floor(u_view);
  for (int spark = 0; spark < 20; spark += 1) {
    if (u_sparks[spark].w > 0.5 && u_sparks[spark].xy == at) {
      o_color = vec4(texelFetch(u_palette, ivec2(int(u_sparks[spark].z), 0), 0).rgb * u_bright, 1.0);
      return;
    }
  }
  discard;
}
`;

export { TRAP_SPARK_FRAG };
