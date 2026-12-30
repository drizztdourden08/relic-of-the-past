/* @layer bridge-wasm @kind data */
const CANOPY_LIGHT = `
uniform float u_canopy;
const float CROWN_LAG = 0.22;

float leafGroup(vec2 crown) {
  float field = noise(crown / vec2(46.0, 36.0) + 4.0) * 0.66 + noise(crown / vec2(18.0, 15.0) + 1.0) * 0.34;
  return smoothstep(0.47, 0.78, field);
}

float insideLeaf(vec2 crown, float size, float salt) {
  vec2 at = crown / size;
  vec2 cell = floor(at);
  float most = -9.0;
  for (int down = -1; down <= 1; down += 1) {
    for (int over = -1; over <= 1; over += 1) {
      vec2 beside = cell + vec2(float(over), float(down));
      vec2 middle = beside + vec2(hash(beside + vec2(salt, 0.0)), hash(beside.yx + vec2(salt + 5.0, 0.0)));
      float turn = hash(beside + vec2(9.0 + salt, 3.0)) * 6.283;
      vec2 off = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * (at - middle);
      float reach = 0.5 + 0.35 * hash(beside + vec2(21.0, salt));
      float along = off.x / reach;
      most = max(most, (0.42 * reach * max(0.0, 1.0 - along * along) - abs(off.y)) * size);
    }
  }
  return most;
}

float canopySpots(vec2 frame) {
  vec2 crown = frame + u_world * (1.0 - CROWN_LAG);
  float group = leafGroup(crown);
  if (group < 0.04) return 0.0;
  vec2 sway = vec2(noise(crown / 90.0 + u_time * 0.16), noise(crown.yx / 90.0 - u_time * 0.13)) - 0.5;
  float leaf = max(insideLeaf(crown + sway * 11.0, 9.0, 0.0), insideLeaf(crown - sway * 9.0, 5.5, 31.0));
  float grown = leaf - 1.8 + 3.7 * group;
  return smoothstep(-0.5, 0.9, grown) * (0.42 + 0.58 * smoothstep(0.2, 0.85, group)) * smoothstep(0.04, 0.2, group);
}
`;

export { CANOPY_LIGHT };
