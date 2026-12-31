/* @layer bridge-wasm @kind config */
const holeNoiseGlsl = `
float chance(ivec2 cell, int salt) {
  uvec3 q = uvec3(uint(cell.x + 4096), uint(cell.y + 4096), uint(salt)) * uvec3(1597334677u, 3812015801u, 2798796415u);
  uint n = (q.x ^ q.y ^ q.z) * 1597334677u;
  n ^= n >> 15;
  return float((n * 2246822519u) >> 8) / 16777216.0;
}
float drift(vec2 at, int salt) {
  ivec2 cell = ivec2(floor(at));
  vec2 part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  float top = mix(chance(cell, salt), chance(cell + ivec2(1, 0), salt), part.x);
  float low = mix(chance(cell + ivec2(0, 1), salt), chance(cell + ivec2(1, 1), salt), part.x);
  return mix(top, low, part.y);
}
`;

export { holeNoiseGlsl };
