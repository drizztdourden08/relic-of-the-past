/* @layer bridge-wasm @kind data */
import { TRAP_HEAD } from './trap-head';

const HEDGEHOG_FRAG = `${TRAP_HEAD}
uniform usampler2D u_hub;
const uint OUTLINE = 1u;
const uint SPIKE = 2u;
const uint RIM = 3u;
const uint FACE = 4u;

vec3 steelAt(uint part, float lit, float far) {
  if (part == OUTLINE) return inkOf(0xcd);
  if (part == SPIKE) return lit > 0.0 ? mix(inkOf(0xef), inkOf(0xee), smoothstep(4.5, 7.5, far)) : mix(inkOf(0xe9), inkOf(0xea), 0.45 + 0.4 * smoothstep(4.5, 7.5, far));
  if (part == RIM) return lit > 0.0 ? mix(inkOf(0xef), inkOf(0xee), lit) : mix(inkOf(0xef), inkOf(0xea), min(1.0, -lit * 1.4));
  if (part == FACE) return mix(inkOf(0xe9), inkOf(0xea), 0.3 - 0.3 * lit);
  return mix(inkOf(0xcf), inkOf(0xce), 0.5 + 0.5 * lit);
}

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(floor(u_view)) - ivec2(u_trap.xy);
  vec2 middle = u_trap.xy + 7.5, from = vec2(at) - 7.5, light = lightAt(middle);
  if (isFloor(frame)) {
    float shade = 0.36 * (1.0 - smoothstep(5.5, 10.0, length((from + light * 1.5 - vec2(0.0, 1.5)) * vec2(1.0, 1.12))));
    if (shade <= 0.02) discard;
    o_color = vec4(0.0, 0.0, 0.0, shade);
    return;
  }
  if (!isTrap(frame) || at != clamp(at, ivec2(0), ivec2(15))) discard;
  uint code = texelFetch(u_hub, at + ivec2(0, int(u_trap.z) * 16), 0).r;
  if (code == 0u) discard;
  float turn = float(code & 15u) * 0.3926991;
  o_color = vec4(steelAt(code >> 4, dot(vec2(cos(turn), sin(turn)), light), length(from)) * u_bright, 1.0);
}
`;

export { HEDGEHOG_FRAG };
