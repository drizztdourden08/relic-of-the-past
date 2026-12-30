/* @layer bridge-wasm @kind data */
const RECEIVE = `
float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }
float greyOf(vec3 color) { return dot(color, vec3(0.3, 0.55, 0.15)); }

vec3 gilded(vec3 paint, vec3 sun) {
  float most = topOf(sun);
  float warmth = most > 0.001 ? (most - min(sun.r, min(sun.g, sun.b))) / most : 0.0;
  return mix(paint, greyOf(paint) * vec3(1.12, 1.0, 0.8), 0.5 * warmth * min(1.0, most));
}

vec3 receive(vec3 paint, vec3 lamps, float dusk) {
  float lamp = greyOf(lamps), most = topOf(lamps);
  float dim = dusk * (1.0 - smoothstep(0.08, 0.7, lamp));
  vec3 seen = mix(paint, greyOf(paint) * vec3(0.88, 0.97, 1.2), 0.72 * dim);
  float warmth = most > 0.001 ? (most - min(lamps.r, min(lamps.g, lamps.b))) / most : 0.0;
  float cool = most > 0.001 ? clamp((lamps.b - lamps.r) / most * 1.6, 0.0, 1.0) : 0.0;
  vec3 kept = mix(vec3(1.12, 1.0, 0.8), vec3(0.92, 0.98, 1.14), cool);
  return mix(seen, greyOf(seen) * kept, 0.85 * warmth * smoothstep(0.02, 0.45, lamp));
}
`;

export { RECEIVE };
