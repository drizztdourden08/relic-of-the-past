/* @layer bridge-wasm @kind data */
const FIRE_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
flat in vec4 v_root;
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
uniform float u_time;
uniform float u_strength;
uniform vec2 u_trail[9];
uniform float u_lean;
uniform float u_tall;

float hash(vec2 at) { return fract(sin(dot(at, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 at) {
  vec2 cell = floor(at), part = fract(at);
  part = part * part * (3.0 - 2.0 * part);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), part.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), part.x), part.y);
}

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

float tongue(vec2 at, float middle, float wide, float tall, float seed) {
  float up = at.y / tall;
  if (up < 0.0 || up > 1.0) return -1.0;
  float bend = (v_hot.w * 1.1 + u_lean) * up * up + (noise(vec2(seed * 31.0, at.y * 0.16 - u_time * 3.1)) - 0.5) * 3.4 * up;
  float side = wide * (0.74 + 0.26 * smoothstep(0.0, 0.14, up)) * pow(1.0 - up, 0.72) * (0.72 + 0.5 * noise(vec2(seed * 7.0 + at.x * 0.2, at.y * 0.28 - u_time * 5.2)));
  return 1.0 - abs(at.x - middle - bend) / max(side, 0.35) - up * 0.18;
}

float heatOf(vec2 at, float size) {
  float seed = v_root.w, wide = v_shape.x * (0.45 + 0.55 * size), tall = v_shape.y * size * u_tall * (0.94 + 0.12 * mod(v_warm.w, 10.0));
  if (wide < 3.5) return tongue(at, 0.0, wide, tall * (0.86 + 0.28 * noise(vec2(seed * 53.0, u_time * 2.3))), seed);
  float best = tongue(at, 0.0, wide * 0.72, tall * (0.8 + 0.3 * noise(vec2(seed * 53.0, u_time * 1.9))), seed);
  best = max(best, tongue(at, -wide * 0.5, wide * 0.52, tall * (0.34 + 0.42 * noise(vec2(seed * 17.0 + 3.0, u_time * 2.6))), seed + 0.31));
  return max(best, tongue(at, wide * 0.5, wide * 0.52, tall * (0.34 + 0.42 * noise(vec2(seed * 29.0 + 8.0, u_time * 2.4))), seed + 0.67));
}

float coreAt(vec2 at, float size) {
  float wide = v_shape.x * (0.45 + 0.55 * size), tall = v_shape.y * size * u_tall;
  float flick = noise(vec2(v_root.w * 71.0, u_time * 3.3));
  return tongue(at - vec2((flick - 0.5) * wide * 0.3, 0.0), 0.0, wide * 0.5, tall * (0.3 + 0.24 * flick), v_root.w + 0.13);
}

float sparkAt(vec2 at, float size) {
  for (int one = 0; one < 3; one += 1) {
    float own = float(one) * 0.37 + v_root.w, turn = u_time * (0.42 + 0.17 * fract(own * 7.3)) + own * 5.0;
    float life = fract(turn), pick = hash(vec2(floor(turn), own));
    if (pick < 0.45) continue;
    vec2 spark = vec2((pick - 0.72) * v_shape.x * 2.4 + sin(life * 7.0 + own * 40.0) * 1.6 + v_hot.w * life * 2.0, v_shape.y * (0.45 + 1.0 * life)) + driftOf(life * 1.9) * 0.8;
    if (all(equal(floor(at), floor(spark)))) return (1.0 - life * life) * size;
  }
  return 0.0;
}

float smokeWay(float up) {
  return sin(up * 3.84 - u_time * 1.3 + v_root.w * 6.0) * (1.0 + 2.2 * up) + v_hot.w * up * 2.5 + driftOf(up * 3.0).x * 0.8 + u_lean * 0.6;
}

float smokeAt(vec2 at, float size) {
  float up = (at.y - v_shape.y * 0.85) / 24.0;
  up = (at.y - driftOf(clamp(up, 0.0, 1.0) * 3.0).y * 0.7 - v_shape.y * 0.85) / 24.0;
  if (up < 0.0 || up > 1.0) return 0.0;
  float way = smokeWay(up), slope = (smokeWay(up + 0.06) - way) / 1.44;
  float away = abs(at.x - way) / sqrt(1.0 + slope * slope);
  float puff = noise(vec2((at.x - way) * 0.42 + slope * 0.6, at.y * 0.24 - u_time * 1.9)) - away / (2.2 + 3.4 * up);
  return step(0.1, puff) * (1.0 - up) * 0.36 * size * floor(v_warm.w / 10.0) / 4.0;
}

vec4 fireColor(float heat, float core) {
  vec3 hot = v_hot.rgb, white = mix(hot, vec3(1.0), 0.74), inner = min(hot * vec3(1.2, 1.16, 1.0), 1.0);
  vec3 middle = min(vec3(hot.r * 1.17, hot.g * 0.72, hot.b * 0.45), 1.0), outer = vec3(hot.r * 0.86, hot.g * 0.31, hot.b * 0.36);
  if (heat > 0.3 && core > 0.12) return vec4(white, 1.0);
  if (heat > 0.42) return vec4(inner, 1.0);
  if (heat > 0.19) return vec4(middle, 1.0);
  return heat > 0.0 ? vec4(outer, 1.0) : vec4(0.0);
}

bool isHidden(vec2 area) {
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(floor(area - u_view), vec2(0.0), u_frame - 1.0)), 0).rg;
  if (mask.r == 4u || mask.r == 5u) return true;
  return mask.r == 6u && (mask.g == 0u || u_cast[int(mask.g)].y > v_shape.w);
}

void main() {
  vec2 area = floor(v_at) + 0.5, at = local(area - v_root.xy);
  if (isHidden(area)) discard;
  float size = fract(v_shape.z) * 1.0101, look = floor(v_shape.z);
  vec3 art = texture(u_picture, (area - u_view) / u_frame).rgb;
  if (look >= 2.0 && max(art.r, max(art.g, art.b)) > 0.25) discard;
  float heat = heatOf(at, size);
  vec4 color = fireColor(heat, coreAt(at, size));
  if (color.a == 0.0 && mod(look, 2.0) >= 1.0) {
    float spark = sparkAt(at, size);
    if (spark > 0.05) color = vec4(mix(v_hot.rgb * vec3(1.0, 0.5, 0.3), v_hot.rgb * 1.15, spark), 1.0);
  }
  if (color.a == 0.0 && v_warm.a > 9.0) color = vec4(vec3(0.62), 1.0) * smokeAt(at, size);
  bool isBed = area.x > v_bed.x && area.x < v_bed.z && area.y > v_bed.y && area.y < v_bed.w;
  if (color.a == 0.0 && isBed) {
    float near = 1.0 - smoothstep(0.0, 15.0, length(at * vec2(1.25, 0.9)));
    color = vec4(v_hot.rgb * vec3(1.0, 0.52, 0.3), 1.0) * floor(near * 5.0 + 0.5) / 5.0 * 0.62 * size;
  }
  o_color = color * u_strength;
}
`;

export { FIRE_FRAG };
