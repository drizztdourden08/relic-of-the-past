/* @layer bridge-wasm @kind data */
const FIRE_COMMON_GLSL = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
flat in vec4 v_root;
flat in vec4 v_box;
flat in vec4 v_shape;
flat in vec4 v_bed;
flat in vec4 v_hot;
flat in vec4 v_warm;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec4 u_cast[49];
uniform vec2 u_view;
uniform vec2 u_frame;
uniform vec4 u_drawn;
uniform float u_time;
uniform float u_strength;
uniform vec2 u_trail[9];
uniform float u_lean;
uniform float u_tall;
uniform float u_modern;

float hash(vec2 at) { return fract(sin(dot(at, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 at) {
  vec2 cell = floor(at), part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), part.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), part.x), part.y);
}

bool isSame(vec2 one, vec2 other) { return all(equal(one, other)); }

float depthOf() { return floor(v_shape.z / 2.0); }

vec2 driftOf(float seconds) {
  float at = clamp(seconds / 0.4, 0.0, 7.999);
  int low = int(at);
  return mix(u_trail[low], u_trail[low + 1], fract(at)) * vec2(1.0, -1.0);
}

vec2 local(vec2 way) {
  int turn = int(v_root.z + 0.5);
  if (turn == 1) return vec2(way.y, way.x);
  if (turn == 2) return vec2(way.x, way.y);
  if (turn == 3) return vec2(way.y, -way.x);
  return vec2(way.x, -way.y);
}

float smokeWay(float up) {
  return sin(up * 3.84 - u_time * 1.3 + v_root.w * 6.0) * (1.0 + 2.2 * up) + v_hot.w * up * 2.5 + driftOf(up * 3.0).x * 0.8 + u_lean * 0.6;
}

bool isHidden(vec2 area) {
  vec2 seen = area - u_view;
  if (any(lessThan(seen, u_drawn.xy)) || any(greaterThanEqual(seen, u_drawn.zw))) return true;
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(floor(seen), vec2(0.0), u_frame - 1.0)), 0).rg;
  if (mask.r == 4u || mask.r == 5u) return true;
  return mask.r == 6u && (mask.g == 0u || u_cast[int(mask.g)].y > v_shape.w);
}

bool isPot(vec2 cell) {
  vec2 at = local(cell - v_root.xy);
  return length((at - vec2(0.0, 7.6)) / vec2(6.1, 6.0)) < 1.0 || at.y > 6.2;
}

bool isInFront(vec2 area, vec3 art) {
  vec2 at = local(area - v_root.xy);
  float light = max(art.r, max(art.g, art.b));
  if (depthOf() == 1.0) return light > 0.25 || isPot(area);
  if (depthOf() == 4.0) return light > 0.45 && at.y < 17.3;
  return depthOf() == 2.0 && art.r > art.g * 1.05 && light > 0.36 && at.y < 3.5 + 4.0 * hash(vec2(floor(area.x), v_root.w));
}

bool isInBed(vec2 area) { return area.x > v_bed.x && area.x < v_bed.z && area.y > v_bed.y && area.y < v_bed.w; }

vec4 emberAt(vec2 at, vec2 area, vec3 art, float size) {
  bool isWood = depthOf() == 2.0;
  if (depthOf() == 1.0 && isPot(floor(area) + 0.5)) return vec4(v_hot.rgb * vec3(1.0, 0.46, 0.24), 0.7) * (at.y < 5.0 ? 0.42 * (1.0 - at.y / 5.0) : 0.0) * size;
  float near = 1.0 - smoothstep(0.0, isWood ? 9.5 : 14.0, length(at * vec2(1.25, 0.9)));
  float live = noise(area * 0.9 + vec2(v_root.w * 40.0, u_time * 0.7)), glow = near * (0.45 + 0.75 * live);
  float light = max(art.r, max(art.g, art.b));
  if (isWood && light > 0.36) glow *= 0.5;
  if (depthOf() == 1.0) glow *= light > 0.25 ? 0.3 : 1.0 - smoothstep(1.5, 4.0, at.y);
  vec3 tone = mix(v_hot.rgb * vec3(0.95, 0.3, 0.2), v_hot.rgb * vec3(1.15, 0.82, 0.5), smoothstep(0.35, 0.95, glow));
  return vec4(tone, 0.85) * clamp(glow, 0.0, 1.0) * size;
}
`;

export { FIRE_COMMON_GLSL };
