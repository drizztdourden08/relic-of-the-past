/* @layer bridge-wasm @kind data */
const BODY_SHADOW = `
const float FEWEST_SLICES = 6.0;
const float MOST_SLICES = 32.0;
const float SUN_SLICES = 2.0;
const float LAMP_SLICES = 1.5;

float covered(vec2 at) {
  ivec2 cell = ivec2(floor(at));
  ivec2 limit = textureSize(u_mask, 0);
  if (cell.x < 0 || cell.y < 0 || cell.x >= limit.x || cell.y >= limit.y) return 0.0;
  return texelFetch(u_mask, cell, 0).g == u_cast ? 1.0 : 0.0;
}

vec2 between(float middle, float girth, float way) {
  if (abs(way) < 0.02) return abs(middle) < girth ? vec2(-1e4, 1e4) : vec2(1.0, -1.0);
  float a = (middle - girth) / way, b = (middle + girth) / way;
  return vec2(min(a, b), max(a, b));
}

float slice(vec2 at, float height, float far) {
  float side = (at.x - u_foot.x) / u_girth.x;
  float deep = max(1.2, u_girth.y * sqrt(max(0.0, 1.0 - side * side)));
  float soft = 0.7 + far * 0.06, blur = 0.3 + far * 0.05;
  float inside = 1.0 - smoothstep(deep - soft, deep + soft, abs(at.y - u_foot.y + u_depth));
  if (inside <= 0.0) return 0.0;
  vec2 cell = vec2(at.x, min(u_foot.y - 0.5 - height / u_lamp.z, u_girth.w)) - u_view;
  return inside * (covered(cell) + covered(cell - vec2(blur, 0.0)) + covered(cell + vec2(blur, 0.0))) / 3.0;
}

float bodyShadow(vec3 at, float base) {
  vec2 way = u_foot.xy - at.xy;
  float climb = u_isLamp > 0.5 ? u_lamp.x / max(dot(way, u_sun.xy) + u_lamp.y, 1.0) : u_sun.z;
  vec2 across = between(way.x, u_foot.w + 1.0, u_sun.x), deep = between(way.y - u_depth, u_girth.y + 2.0, u_sun.y);
  float near = max(max(across.x, deep.x), max(0.0, -base / climb));
  float far = min(min(across.y, deep.y), (u_body.w * u_lamp.z - base) / climb);
  if (far < near) return 0.0;
  float best = 0.0;
  float passed = max(abs(u_sun.x), climb / u_lamp.z) * (far - near);
  int slices = int(clamp(ceil(passed * (u_isLamp > 0.5 ? LAMP_SLICES : SUN_SLICES)), FEWEST_SLICES, MOST_SLICES));
  for (int i = 0; i < slices; i += 1) {
    float reach = mix(near, far, (float(i) + 0.5) / float(slices));
    best = max(best, slice(at.xy + u_sun.xy * reach, base + reach * climb, reach));
    if (best > 0.99) break;
  }
  return best * (1.0 - smoothstep(90.0, 170.0, near));
}

float bodyTouch(vec2 at, float step) {
  float away = length((at - u_foot.xy + vec2(0.0, 1.0)) / vec2(u_girth.x + 1.5, u_girth.y + 1.0));
  return (1.0 - smoothstep(0.45, 1.1, away)) * (1.0 - smoothstep(1.0, 5.0, max(0.0, abs(step) - 5.0))) * (1.0 - smoothstep(1.0, 5.0, u_girth.z));
}
`;

export { BODY_SHADOW };
