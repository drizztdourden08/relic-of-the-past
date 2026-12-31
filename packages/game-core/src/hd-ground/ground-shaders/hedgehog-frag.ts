/* @layer bridge-wasm @kind data */
import { TRAP_HEAD } from './trap-head';

const HEDGEHOG_FRAG = `${TRAP_HEAD}
void main() {
  ivec2 frame = ivec2(v_at);
  vec2 middle = u_trap.xy + 7.5, from = vec2(frame) + floor(u_view) - middle, light = lightAt(middle);
  if (isFloor(frame)) {
    float shade = 0.62 * (1.0 - smoothstep(4.0, 9.5, length(from + light * 2.0 - vec2(0.0, 1.0))));
    if (shade <= 0.02) discard;
    o_color = vec4(0.0, 0.0, 0.0, shade);
    return;
  }
  if (!isTrap(frame)) discard;
  uint ink = texelFetch(u_shown, frame, 0).r & 15u;
  bool isBoss = abs(from.x) < 3.1 && abs(from.y) < 2.6;
  float lit = 0.5 + 0.5 * dot(normalize(from), light);
  vec3 grey = inkOf(0xef), white = inkOf(0xee), color = mix(grey, white, clamp(lit * 0.8 + smoothstep(4.0, 7.5, length(from)) * 0.4, 0.0, 1.0));
  if (isBoss) color = ink == 15u ? mix(grey, inkOf(0xea), 0.35 - 0.35 * lit) : white;
  o_color = vec4(color * u_bright, 1.0);
}
`;

export { HEDGEHOG_FRAG };
