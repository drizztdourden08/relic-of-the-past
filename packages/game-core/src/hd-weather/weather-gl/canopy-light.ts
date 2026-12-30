/* @layer bridge-wasm @kind data */
const CANOPY_LIGHT = `
uniform float u_canopy;
uniform float u_hasCrowns;
uniform sampler2D u_crowns;
uniform sampler2D u_treetops;
uniform vec4 u_land;

float insideLeaf(vec2 place, float size, float salt) {
  vec2 at = place / size;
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

vec2 canopySpots(vec2 frame) {
  if (u_hasCrowns < 0.5) return vec2(0.6, 0.0);
  vec2 area = frame + u_world - u_land.xy, whole = u_land.zw;
  vec2 sway = vec2((noise(area / 70.0 + vec2(u_time * 0.13, 0.0)) - 0.5) * 4.0, (noise(area.yx / 70.0 - vec2(u_time * 0.11, 0.0)) - 0.5) * 3.0);
  vec2 cover = texture(u_crowns, clamp((area + sway) / whole, 0.0, 1.0)).rg;
  float leaf = max(insideLeaf(area + sway * 0.6, 8.0, 0.0), insideLeaf(area - sway * 0.5, 5.0, 31.0));
  float gap = smoothstep(-0.6, 1.2, leaf + (0.23 - cover.r) * 30.0 - cover.g * 7.0) * (0.6 + 0.4 * (1.0 - smoothstep(0.03, 0.24, cover.r)));
  float grove = smoothstep(0.42, 0.6, noise(area / vec2(29.0, 23.0) + vec2(3.0, 8.0))) * (1.0 - smoothstep(0.25, 0.9, cover.r));
  float speck = smoothstep(-0.3, 1.0, leaf - 0.75 + 1.6 * (noise(area / vec2(21.0, 17.0) + vec2(3.0, 8.0)) - 0.5)) * grove * 0.72;
  float deep = smoothstep(0.1, 0.55, cover.r);
  return vec2(mix(max(gap, speck), 0.5, texture(u_treetops, clamp(area / whole, 0.0, 1.0)).r), deep);
}
`;

export { CANOPY_LIGHT };
