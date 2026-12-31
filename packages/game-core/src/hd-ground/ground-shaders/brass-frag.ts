/* @layer bridge-wasm @kind data */
import { TRAP_HEAD } from './trap-head';

const BRASS_FRAG = `${TRAP_HEAD}
const float GLEAM_EVERY = 56.0;

vec3 brassAt(float level) {
  if (level < 0.4) return mix(inkOf(0xcd), inkOf(0xcf), level / 0.4);
  return level < 0.8 ? mix(inkOf(0xcf), inkOf(0xce), (level - 0.4) / 0.4) : mix(inkOf(0xce), inkOf(0xc9), min(1.0, (level - 0.8) / 0.5));
}

void main() {
  ivec2 frame = ivec2(v_at);
  vec2 at = vec2(frame) + floor(u_view), middle = u_trap.xy + 15.5, from = at - middle, light = lightAt(middle);
  if (isFloor(frame)) {
    ivec2 way = ivec2(round(-light * 3.0));
    if (!isTrap(frame - way) && !isTrap(frame - way / 2)) discard;
    o_color = vec4(0.0, 0.0, 0.0, 0.42);
    return;
  }
  if (!isTrap(frame)) discard;
  uint ink = texelFetch(u_shown, frame, 0).r & 15u;
  float far = length(from), lit = dot(from / max(far, 1.0), light), gleam = 1.0 - smoothstep(0.0, 3.0, abs(mod(at.x + at.y, GLEAM_EVERY) - GLEAM_EVERY * 0.5));
  if (ink == 13u) o_color = vec4(mix(inkOf(0xcd), inkOf(0xcf), 0.22 * max(0.0, lit)), 1.0);
  else if (ink == 9u || ink == 12u) {
    float steel = far < 3.0 ? 1.0 : clamp(0.72 + 0.28 * lit + 0.5 * gleam - (ink == 12u ? 0.3 : 0.0), 0.0, 1.0);
    o_color = vec4(mix(inkOf(0xcd), inkOf(0xc9), 0.2 + 0.8 * steel), 1.0);
  } else {
    float round_ = smoothstep(1.0, 9.0, far);
    o_color = vec4(brassAt((ink == 14u ? 0.76 : 0.4) + 0.34 * lit * round_ + 0.3 * gleam), 1.0);
  }
  o_color.rgb *= u_bright;
}
`;

export { BRASS_FRAG };
