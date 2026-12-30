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
  float gap = noise(crown / vec2(62.0, 48.0) + 4.0) * 0.66 + noise(crown / vec2(26.0, 21.0) + 1.0) * 0.34;
  float leaves = leafEdge((crown + sway * 9.0 + u_drift * 0.06) / 8.5);
  float small = leafEdge((crown - sway * 7.0) / 5.0 + 31.0);
  float open = (gap - 0.63) * 5.0 + (leaves - 0.45) * 1.2 + (small - 0.42) * 0.7;
  return smoothstep(0.0, 0.2, open) * (0.86 + 0.14 * noise(crown / 20.0 + u_time * 0.4));
}
`;

export { CANOPY_LIGHT };
