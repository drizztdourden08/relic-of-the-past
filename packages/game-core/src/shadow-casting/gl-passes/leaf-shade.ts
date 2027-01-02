/* @layer bridge-wasm @kind data */
const LEAF_SHADE = `
float leafShade(float depth) { return mix(0.42, 0.92, smoothstep(0.0, 12.0, depth)); }
`;

export { LEAF_SHADE };
