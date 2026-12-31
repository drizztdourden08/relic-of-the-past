/* @layer bridge-wasm @kind data */
const MIST_LIMIT = `
uniform sampler2D u_landColors;
uniform vec4 u_misty;
const vec3 DEEP_MIST = vec3(0.316, 0.324, 0.292);

vec2 insideLand(vec2 area) {
  vec2 last = u_land.zw - 1.0, turned = mix(area, -area, lessThan(area, vec2(0.0)));
  return clamp(mix(turned, 2.0 * last - turned, greaterThan(turned, last)), vec2(0.0), last);
}

bool isBlackSide(float across) {
  for (int at = 0; at < 6; at += 1) {
    uint layer = layerAt(vec2(across, u_frame.y * (0.1 + 0.16 * float(at))));
    if (layer != 0u && !isBare(layer)) return false;
  }
  return true;
}

float limitVeil(vec2 area, float past, bool isBeyond) {
  float waver = 18.0 * (noise(vec2(area.y / 38.0 + 3.0, area.x / 50.0 + u_time * 0.05)) - 0.5);
  float drifting = 0.85 + 0.3 * noise((area - u_drift * 0.55) / vec2(60.0, 28.0) + vec2(3.0, 0.0));
  if (isBeyond) return min(0.97, (0.42 + 0.5 * smoothstep(0.0, 95.0, past + waver * 0.8)) * drifting);
  float left = u_land.x - u_world.x, right = u_world.x + u_frame.x - u_land.x - u_land.z;
  float toLeft = smoothstep(0.0, 16.0, left) * (1.0 - smoothstep(0.0, 70.0, area.x + waver));
  float toRight = smoothstep(0.0, 16.0, right) * (1.0 - smoothstep(0.0, 70.0, u_land.z - area.x + waver));
  return max(toLeft, toRight) * 0.42 * drifting;
}

float nearWoods(vec2 world) {
  vec2 past = max(max(u_misty.xy - world, world - u_misty.zw), vec2(0.0));
  float far = length(past);
  if (far <= 0.0) return 1.0;
  return 1.0 - smoothstep(0.0, 72.0, far + 22.0 * (noise((world - u_drift * 0.55) / vec2(44.0, 26.0)) - 0.5));
}

float deepness(float past, float wall) { return past > 0.0 ? 0.45 + 0.5 * smoothstep(0.0, 95.0, past) : min(0.45, wall); }
`;

export { MIST_LIMIT };
