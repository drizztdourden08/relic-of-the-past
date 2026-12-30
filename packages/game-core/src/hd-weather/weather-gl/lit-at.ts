/* @layer bridge-wasm @kind data */
const LIT_LINEAR = `
vec3 litAt(vec2 frame) { return texture(u_lit, frame / u_frame).rgb * 2.0; }
`;

const LIT_ROOTED = `
vec3 litAt(vec2 frame) {
  vec3 kept = texture(u_lit, frame / u_frame).rgb;
  return kept * kept * 2.0;
}
`;

export { LIT_LINEAR, LIT_ROOTED };
