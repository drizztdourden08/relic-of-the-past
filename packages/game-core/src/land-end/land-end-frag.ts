/* @layer bridge-wasm @kind data */
import { LAND_FOLD } from './land-fold';
import { LAND_PAST } from './land-past';

const LAND_END_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec2 u_frame;
uniform vec2 u_world;
${LAND_PAST}
${LAND_FOLD}
const vec2 BESIDE[6] = vec2[6](vec2(-18.0, 0.0), vec2(18.0, 0.0), vec2(-34.0, 0.0), vec2(34.0, 0.0), vec2(0.0, -26.0), vec2(0.0, 26.0));
bool isGround(vec2 at) {
  uint found = texelFetch(u_mask, ivec2(at), 0).r;
  return found == 1u || found == 2u;
}

void main() {
  uint layer = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  if (!isPast(v_at) || layer == 4u || layer == 6u) { o_color = vec4(texture(u_picture, v_at / u_frame).rgb, 1.0); return; }
  vec2 low = u_drawn.xy, high = u_drawn.zw, past = max(vec2(0.0), max(low - v_at, v_at - high));
  vec2 home = turnedBack(v_at + u_world, low + u_world, high + u_world) - u_world;
  for (int at = 0; at < 6 && !isGround(home); at += 1) {
    vec2 beside = home + BESIDE[at];
    if (all(greaterThan(beside, low)) && all(lessThan(beside, high)) && isGround(beside)) home = beside;
  }
  float radius = WIDEST_BLUR * smoothstep(0.0, 44.0, max(past.x, past.y));
  float level = log2(max(1.0, float(textureSize(u_picture, 0).x) / u_frame.x * radius * 0.36));
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int tap = 0; tap < 28; tap += 1) {
    float turn = float(tap) * 2.39996, reach = max(radius, tap > 19 ? 14.0 : 0.0) * sqrt((float(tap) + 0.5) / 28.0);
    vec2 there = clamp(home + vec2(cos(turn), sin(turn)) * reach, low + 0.5, high - 0.5);
    float counts = isGround(there) ? (tap > 19 ? 0.002 : 1.0) : 0.00001;
    sum += textureLod(u_picture, there / u_frame, level).rgb * counts;
    weight += counts;
  }
  o_color = vec4(sum / weight * dimmed(farShare(past, max(low, u_frame - high))), 1.0);
}
`;

export { LAND_END_FRAG };
