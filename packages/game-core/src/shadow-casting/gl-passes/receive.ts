/* @layer bridge-wasm @kind data */
const RECEIVE = `
float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }
float greyOf(vec3 color) { return dot(color, vec3(0.3, 0.55, 0.15)); }

vec3 receive(vec3 paint, vec3 light, vec3 lamps, float dusk) {
  float lamp = greyOf(lamps), most = topOf(lamps);
  float dim = dusk * (1.0 - smoothstep(0.08, 0.7, lamp));
  vec3 seen = mix(paint, greyOf(paint) * vec3(0.84, 1.0, 1.24), 0.62 * dim);
  float warmth = most > 0.001 ? (most - min(lamps.r, min(lamps.g, lamps.b))) / most : 0.0;
  return mix(seen, vec3(greyOf(seen)), 0.62 * warmth * min(1.0, lamp / max(greyOf(light), 0.001)));
}
`;

export { RECEIVE };
