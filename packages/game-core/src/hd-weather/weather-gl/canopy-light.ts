/* @layer bridge-wasm @kind data */
const CANOPY_LIGHT = `
uniform float u_canopy;

float crownMass(vec2 world) {
  const vec2 ROOM = vec2(92.0, 78.0);
  vec2 cell = floor(world / ROOM);
  float mass = 0.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down));
      vec3 own = vec3(hash(beside + vec2(3.0, 11.0)), hash(beside + vec2(17.0, 5.0)), hash(beside + vec2(29.0, 2.0)));
      if (own.z < 0.27) continue;
      vec2 swing = vec2(2.8, 1.9) * sin(u_time * (vec2(0.6, 0.5) + 0.4 * own.xz) + own.yx * 6.283);
      vec2 off = world - (beside + 0.5 + 0.56 * (own.xy - 0.5)) * ROOM - swing;
      float reach = 39.0 + 20.0 * hash(beside + vec2(41.0, 7.0));
      mass += exp(clamp(reach - length(off * vec2(1.0, 1.1)), -60.0, 60.0) / 6.5);
    }
  }
  return 6.5 * log(max(mass, 0.00001));
}

vec2 canopyRoof(vec2 world) {
  vec2 leaves = world + (vec2(noise(world / 60.0 + vec2(u_time * 0.21, 0.0)), noise(world.yx / 60.0 - vec2(u_time * 0.17, 0.0))) - 0.5) * vec2(3.2, 2.4);
  float under = crownMass(world) + 13.0 * (noise(leaves / vec2(17.0, 15.0) + vec2(5.0, 0.0)) - 0.5)
    + 11.0 * (noise(leaves / vec2(7.3, 6.6) + vec2(0.0, 7.0)) - 0.5) + 7.0 * (noise(leaves / vec2(3.4, 3.1) + vec2(2.0, 0.0)) - 0.5);
  float open = (1.0 - smoothstep(-2.6, 2.8, under)) * (0.84 + 0.16 * smoothstep(2.0, 20.0, -under));
  float rim = smoothstep(1.0, 5.0, under) * (1.0 - smoothstep(13.0, 32.0, under));
  float chink = noise(leaves / vec2(5.6, 5.0) + vec2(31.0, 3.0)) * 0.62 + noise(leaves / vec2(2.7, 2.5) + vec2(9.0, 0.0)) * 0.38;
  float speck = smoothstep(0.57, 0.7, chink) * smoothstep(0.42, 0.62, noise(leaves / vec2(23.0, 20.0) + vec2(8.0, 2.0))) * rim * 0.72;
  return vec2(max(open, speck), smoothstep(6.0, 45.0, under));
}
`;

export { CANOPY_LIGHT };
