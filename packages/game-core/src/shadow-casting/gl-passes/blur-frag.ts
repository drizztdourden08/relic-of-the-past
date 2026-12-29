/* @layer bridge-wasm @kind data */
const BLUR_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_source;
uniform vec2 u_step;
uniform float u_bright;
void main() {
  vec4 sum = vec4(0.0);
  for (int i = -6; i <= 6; i += 1) {
    float weight = exp(-float(i * i) / 14.0);
    vec4 color = texture(u_source, v_at + u_step * float(i));
    float light = max(color.r, max(color.g, color.b));
    color.rgb *= mix(1.0, smoothstep(0.62, 1.0, light), u_bright);
    sum += color * weight;
  }
  o_color = vec4(sum.rgb / max(sum.a, 0.001), 1.0) * step(0.001, sum.a);
}
`;

export { BLUR_FRAG };
