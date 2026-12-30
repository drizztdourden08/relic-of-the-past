/* @layer bridge-wasm @kind data */
const CANOPY_LIGHT = `
uniform float u_canopy;
const float CROWN_LAG = 0.22;

float leafEdge(vec2 at) {
  vec2 cell = floor(at);
  float near = 9.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down));
      vec2 leaf = beside + vec2(hash(beside), hash(beside.yx + 5.0)) - at;
      float turn = hash(beside + 9.0) * 6.283;
      leaf = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * leaf;
      near = min(near, length(leaf * vec2(1.0, 2.1)));
    }
  }
  return near;
}

float canopySpots(vec2 frame) {
  vec2 crown = frame + u_world * (1.0 - CROWN_LAG);
  vec2 sway = vec2(noise(crown / 90.0 + u_time * 0.16), noise(crown.yx / 90.0 - u_time * 0.13)) - 0.5;
  float gap = noise(crown / vec2(118.0, 92.0) + 4.0) * 0.62 + noise(crown / vec2(47.0, 38.0) + 1.0) * 0.38;
  float leaves = leafEdge((crown + sway * 9.0 + u_drift * 0.06) / 8.5);
  float small = leafEdge((crown - sway * 7.0) / 5.0 + 31.0);
  float open = smoothstep(0.55, 0.78, gap);
  float ragged = smoothstep(0.16, 0.5, leaves * 0.72 + small * 0.34 + open - 0.62);
  return open * ragged * (0.86 + 0.14 * noise(crown / 20.0 + u_time * 0.4));
}
`;

export { CANOPY_LIGHT };
