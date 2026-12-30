/* @layer bridge-wasm @kind data */
const MIST_MAIN = `
uniform float u_share;
uniform float u_mist;
uniform float u_thick;
uniform vec3 u_mistColor;
uniform sampler2D u_standing;
uniform sampler2D u_shelter;
uniform vec4 u_land;
uniform vec4 u_feet[49];
uniform vec4 u_trail[6];
const float THICKEST = 0.62;

float aboveFoot(vec2 frame, vec2 area, uvec2 mask) {
  if (mask.r == 6u && mask.g > 0u) return max(0.0, u_feet[int(min(mask.g, 48u))].x - frame.y) * 1.3;
  return texelFetch(u_standing, ivec2(clamp(area, vec2(0.0), u_land.zw - 1.0)), 0).r * 255.0;
}

float parting(vec2 foot) {
  float open = 1.0;
  for (int at = 0; at < 6; at += 1) {
    float away = length((foot - u_trail[at].xy) * vec2(1.0, 1.6));
    open = min(open, 1.0 - u_trail[at].z * (1.0 - smoothstep(5.0, 21.0, away)));
  }
  return open;
}

void main() {
  o_color = vec4(0.0);
  uvec2 mask = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).rg;
  vec2 world = v_at + u_world, area = world - u_land.xy;
  if (isBare(mask.r) || any(lessThan(area, vec2(0.0))) || any(greaterThanEqual(area, u_land.zw))) return;
  float up = aboveFoot(v_at, area, mask);
  float low = 1.0 - smoothstep(3.0, 15.0, up);
  if (low <= 0.0) return;
  vec2 foot = vec2(world.x, world.y + up), at = foot - u_drift * 0.55;
  float field = noise(at / vec2(86.0, 30.0)) * 0.5 + noise(at / vec2(37.0, 14.0) + vec2(4.0, u_time * 0.05)) * 0.32
    + noise(at / vec2(15.0, 6.5) + vec2(9.0, -u_time * 0.08)) * 0.18;
  float shelter = texture(u_shelter, clamp(area / u_land.zw, 0.0, 1.0)).r;
  float bank = 0.36 + 0.5 * noise(foot / vec2(240.0, 150.0) + 17.0) + 0.6 * smoothstep(0.12, 0.6, shelter);
  float veil = min(THICKEST, (0.14 + 0.62 * smoothstep(0.34, 0.72, field)) * bank) * low * parting(foot) * u_thick * u_mist * u_open * u_share;
  vec3 color = sqrt(min(vec3(1.0), u_mistColor * (0.3 + litAt(v_at) * 0.8))) * (0.88 + 0.12 * noise(foot / vec2(19.0, 8.0)));
  float grain = (hash(floor(v_at * 3.0)) - 0.5) / 255.0;
  o_color = vec4(color * veil + grain * step(0.01, veil), veil);
}
`;

export { MIST_MAIN };
