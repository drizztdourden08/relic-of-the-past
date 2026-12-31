/* @layer bridge-wasm @kind data */
const LAMP_LIGHT = `
uniform vec4 u_lamps[16];

vec2 lightAt(vec2 at) {
  vec2 way = vec2(-0.0035, -0.0025);
  for (int lamp = 0; lamp < 16; lamp += 1) {
    vec2 far = u_lamps[lamp].xy - at;
    way += u_lamps[lamp].z * far / (dot(far, far) + 400.0);
  }
  return normalize(way);
}
`;

export { LAMP_LIGHT };
