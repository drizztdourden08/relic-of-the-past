/* @layer bridge-wasm @kind data */
const ROOF_DROPS = `
uniform highp sampler2D u_surface;
uniform vec2 u_area;
uniform vec2 u_size;
const float DROP_ROOM = 5.0;

vec4 surfaceAt(vec2 area) { return texelFetch(u_surface, ivec2(clamp(area, vec2(0.0), u_size - 1.0)), 0); }
bool isRoof(vec4 surface) { return surface.x > 9.0 && dot(surface.zw, surface.zw) < 0.8; }
bool isUpright(vec2 frame, uint kind) {
  vec4 surface = surfaceAt(frame + u_area);
  return surface.x > 0.5 ? dot(surface.zw, surface.zw) >= 0.8 : kind == UPRIGHT;
}

float roofDrops(vec2 frame) {
  vec2 area = frame + u_area;
  if (isRoof(surfaceAt(area))) return 0.0;
  float room = floor(area.x / DROP_ROOM);
  float dice = hash(vec2(room, 41.0));
  float column = (room + 0.25 + 0.5 * dice) * DROP_ROOM;
  if (abs(area.x - column) > 1.4) return 0.0;
  float fallen = 0.0, height = 0.0;
  for (float up = 1.0; up < 34.0; up += 1.0) {
    vec4 above = surfaceAt(vec2(column, area.y - up));
    if (isRoof(above)) { fallen = up; height = above.x; break; }
  }
  if (fallen == 0.0 || fallen > height + 2.0) return 0.0;
  float beat = u_time / (0.7 + 1.5 * dice) + dice * 9.0;
  float age = fract(beat) * (0.7 + 1.5 * dice);
  float place = 150.0 * age * age;
  float fine = 1.0 / u_zoom;
  float across = smoothstep(0.42 + fine, 0.1, abs(area.x - column));
  float along = smoothstep(2.6, 0.0, place - fallen) * step(fallen, place);
  float landed = smoothstep(0.12, 0.0, abs(age - sqrt(height / 150.0) - 0.05)) * smoothstep(1.4, 0.3, length((area - vec2(column, area.y - fallen + height)) * vec2(1.0, 1.7)));
  return max(across * along, landed);
}
`;

const WITHOUT_HEIGHTS = `
bool isUpright(vec2 frame, uint kind) { return kind == UPRIGHT; }
float roofDrops(vec2 frame) { return 0.0; }
`;

export { ROOF_DROPS, WITHOUT_HEIGHTS };
