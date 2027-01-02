/* @layer bridge-wasm @kind logic */
import { LIT_LINEAR, LIT_ROOTED } from './lit-at';

const laidOverFrag = (lit: 'linear' | 'rooted'): string => `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_over;
uniform sampler2D u_lit;
uniform usampler2D u_mask;
uniform vec2 u_frame;
uniform float u_share;
${lit === 'linear' ? LIT_LINEAR : LIT_ROOTED}
void main() {
  ivec2 cell = ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0));
  uint layer = texelFetch(u_mask, cell, 0).r;
  if (layer == 4u || layer == 5u) { o_color = vec4(0.0); return; }
  vec4 over = texelFetch(u_over, cell, 0);
  o_color = vec4(over.rgb * sqrt(clamp(0.16 + 0.84 * litAt(vec2(cell) + 0.5), 0.0, 1.0)), over.a) * u_share;
}
`;

export { laidOverFrag };
