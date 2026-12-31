/* @layer bridge-wasm @kind data */
const SORTED_KIND = `
uniform sampler2D u_kind;
int kindAt(ivec2 at) { return int(texelFetch(u_kind, inside(at), 0).r * 255.0 + 0.5); }
`;

export { SORTED_KIND };
