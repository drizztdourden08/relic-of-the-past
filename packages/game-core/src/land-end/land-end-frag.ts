/* @layer bridge-wasm @kind data */
import { LAND_FOLD } from './land-fold';
import { LAND_GAP } from './land-past';
import { SHORE_FOLD } from './shore-fold';

const LAND_END_FRAG = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform vec2 u_frame;
uniform vec2 u_world;
${LAND_GAP}
${LAND_FOLD}
${SHORE_FOLD}
const vec2 BESIDE[6] = vec2[6](vec2(-18.0, 0.0), vec2(18.0, 0.0), vec2(-34.0, 0.0), vec2(34.0, 0.0), vec2(0.0, -26.0), vec2(0.0, 26.0));
bool isGround(vec2 at) {
  uint found = texelFetch(u_mask, ivec2(at), 0).r;
  return found == 1u || found == 2u;
}

vec3 fromShore(vec2 frame, vec4 shore) {
  vec2 low = shore.xy, high = shore.zw, past = beyondShore(frame, shore);
  vec2 home = turnedBack(frame + u_world, low + u_world, high + u_world) - u_world;
  for (int at = 0; at < 6 && !isGround(home); at += 1) {
    vec2 beside = home + BESIDE[at];
    if (all(greaterThan(beside, low)) && all(lessThan(beside, high)) && isGround(beside)) home = beside;
  }
  float radius = blurAt(max(past.x, past.y));
  float level = log2(max(1.0, float(textureSize(u_picture, 0).x) / u_frame.x * radius * 0.36));
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int tap = 0; tap < 44; tap += 1) {
    float turn = float(tap) * 2.39996, reach = max(radius, tap > 35 ? 14.0 : 0.0) * sqrt((float(tap) + 0.5) / 44.0);
    vec2 there = clamp(home + vec2(cos(turn), sin(turn)) * reach + alongBorder(past, float(tap)), low + 0.5, high - 0.5);
    float counts = isGround(there) ? (tap > 35 ? 0.002 : 1.0) : 0.00001;
    sum += textureLod(u_picture, there / u_frame, level).rgb * counts;
    weight += counts;
  }
  float share = u_shores > 1.5 ? min(1.0, max(past.x, past.y) / 160.0) : farShare(past, max(low, u_frame - high));
  return sum / weight * dimmed(share);
}

vec2 onLand(vec2 frame) {
  for (int at = 0; at < 2 && u_shores > 1.5; at += 1) {
    vec4 shore = shoreOf(at);
    if (all(greaterThanEqual(frame, shore.xy)) && all(lessThan(frame, shore.zw))) return clamp(frame, shore.xy + 0.5, shore.zw - 0.5);
  }
  return frame;
}

void main() {
  uint layer = texelFetch(u_mask, ivec2(clamp(v_at, vec2(0.0), u_frame - 1.0)), 0).r;
  vec3 sum = vec3(0.0);
  float weight = 0.0;
  for (int at = 0; at < 2; at += 1) {
    float share = isPast(v_at) && layer != 4u && layer != 6u ? shoreShare(v_at, at) : 0.0;
    if (share <= 0.0) continue;
    sum += fromShore(v_at, shoreOf(at)) * share;
    weight += share;
  }
  o_color = vec4(weight > 0.0 ? sum / weight : texture(u_picture, onLand(v_at) / u_frame).rgb, 1.0);
}
`;

export { LAND_END_FRAG };
