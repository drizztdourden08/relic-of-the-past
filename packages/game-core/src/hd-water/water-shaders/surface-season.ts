/* @layer bridge-wasm @kind data */
const SURFACE_SEASON = `
const float SEEN_ROWS = 14.0;

bool isSeasoned() { return u_room < 0.5 && u_season.x + u_season.y + u_season.z > 0.01; }

bool liesOnWater(uint entry, vec3 plain) {
  return isSeasoned() && u_mixed > 0.99 && u_bright > 0.3 && distance(plain, colorOf(entry)) > 0.3 * u_bright;
}

vec3 seasoned(vec3 color) {
  float light = dot(color, vec3(0.299, 0.587, 0.114)), top = max(color.r, max(color.g, color.b)), green = (color.g - max(color.r, color.b)) / max(top, 0.01);
  bool isDark = u_season.w > 0.5;
  float leafy = isDark ? step(color.b, top * 0.64) * step(color.r * 0.86, color.g) : smoothstep(0.1, 0.3, green), deep = 1.0 - smoothstep(0.3, 0.42, light);
  vec3 autumn = isDark ? light * vec3(1.2, 0.95, 0.72) : mix(light * vec3(1.18, 1.05, 0.48), light * vec3(1.75, 0.92, 0.36), deep);
  vec3 spring = isDark ? light * vec3(1.02, 1.01, 0.9) : color * vec3(1.06, 1.05, 0.93);
  color = mix(color, autumn, leafy * u_season.x * 0.7);
  color = mix(color, spring, leafy * u_season.z * 0.7);
  vec3 cover = isDark ? vec3(0.28, 0.27, 0.3) : vec3(0.86, 0.91, 0.97) * (0.72 + 0.5 * light);
  return mix(color, min(cover, vec3(1.0)), u_season.y * mix(0.4, 0.78, leafy));
}

vec3 mirroredThing(uint entry, vec2 frame, float far) {
  vec3 own = texelFetch(u_palette, ivec2(int(entry), 0), 0).rgb;
  if (!isSeasoned()) return own;
  vec2 there = vec2(frame.x, frame.y - far);
  float seen = smoothstep(u_drawn.y, u_drawn.y + SEEN_ROWS, there.y);
  ivec2 cell = ivec2(clamp(there, vec2(0.0), u_frame - 1.0));
  if (seen <= 0.0 || u_bright < 0.1 || texelFetch(u_mask, cell, 0).r > 2u) return seasoned(own);
  return mix(seasoned(own), texture(u_picture, (vec2(cell) + 0.5) / u_frame).rgb / u_bright, seen);
}
`;

export { SURFACE_SEASON };
