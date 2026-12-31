/* @layer bridge-wasm @kind data */
const SLIDING_FLOOR = `
const int FLOOR_STEP = 16;
const ivec2 WAYS[8] = ivec2[8](ivec2(1, 0), ivec2(-1, 0), ivec2(0, 1), ivec2(0, -1), ivec2(1, 1), ivec2(-1, 1), ivec2(1, -1), ivec2(-1, -1));

vec3 pictureAt(vec2 at) { return texelFetch(u_picture, ivec2(at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb; }

vec3 slidingAt(ivec2 frame, ivec2 at, uvec2 owner, vec3 other) {
  for (int far = 1; far < 5; far += 1) {
    for (int way = 0; way < 8; way += 1) {
      ivec2 off = WAYS[way] * FLOOR_STEP * far, to = frame + off;
      if (to != clamp(to, ivec2(0), textureSize(u_mask, 0) - 1) || texelFetch(u_entries, inside(at + off), 0).r != NEVER) continue;
      uint there = texelFetch(u_mask, to, 0).r;
      if (there <= 2u && there != owner.r) return pictureAt(vec2(to) + 0.5);
    }
  }
  return other;
}
`;

export { SLIDING_FLOOR };
