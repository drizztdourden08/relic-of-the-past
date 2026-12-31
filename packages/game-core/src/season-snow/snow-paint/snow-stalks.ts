/* @layer bridge-wasm @kind data */
const SNOW_STALKS = `
const ivec2 STALK_CELL = ivec2(15, 11);

int bladeAt(ivec2 world, ivec2 root, ivec2 cell, float depth, bool isTall) {
  float luck = chance(cell, 51), tall = isTall ? 4.0 + luck * 5.0 : 1.0 + luck * luck * 6.0;
  int few = luck < 0.35 ? 1 : luck < 0.75 ? 2 : 4, blades = isTall ? 5 : few;
  int sides[5] = int[5](0, chance(cell, 52) < 0.5 ? -1 : 2, -3, 3, -5);
  for (int blade = 0; blade < blades; blade += 1) {
    int full = int(tall * (blade == 0 ? 1.0 : 0.45 + chance(cell, 45 + blade) * 0.5) + depth + 0.5), up = root.y - (blade > 2 ? 1 : 0) - world.y;
    if (up < int(depth + 0.5) || up >= full) continue;
    float way = float(up) / float(full);
    int lean = int(floor(way * way * float(sides[blade]) * 0.8 + (chance(cell, 50) - 0.5) * 5.0 * way * way + 0.5));
    if (world.x != root.x + sides[blade] + lean) continue;
    if (up >= full - 1 && tall > 3.0) return 3;
    return up <= int(depth + 1.5) ? 1 : 2;
  }
  return 0;
}

int stalkAt(ivec2 world, ivec2 at) {
  ivec2 here = ivec2(floor(vec2(world) / vec2(STALK_CELL)));
  for (int down = 1; down >= 0; down -= 1) {
    for (int across = -1; across <= 1; across += 1) {
      ivec2 cell = here + ivec2(across, down), root = cell * STALK_CELL + ivec2(1.0 + chance(cell, 41) * 13.0, 1.0 + chance(cell, 42) * 9.0), foot = root - world + at;
      vec4 look = lookAt(foot), snow = snowAt(foot);
      int soil = int(look.r + 0.5);
      if ((soil != MEADOW && soil != TALL) || snow.b < 0.5 || snow.b > 1.5 || snow.a > 0.25) continue;
      float wide = smoothstep(0.55, 0.8, drift(vec2(root), 41.0, 43)) * 0.3 + smoothstep(150.0, 40.0, look.b) * 0.3 + 0.015;
      if (chance(cell, 44) > (soil == TALL ? 0.9 : wide)) continue;
      int part = bladeAt(world, root, cell, snow.r, soil == TALL);
      if (part > 0) return part;
    }
  }
  return 0;
}

vec3 stalkColor(int part) {
  if (part == 3) return vec3(196.0, 206.0, 178.0) / 255.0;
  if (part == 1) return vec3(86.0, 104.0, 84.0) / 255.0;
  return vec3(112.0, 128.0, 84.0) / 255.0;
}
`;

export { SNOW_STALKS };
