/* @layer bridge-wasm @kind data */
import { HUB_STEEL } from './hub-steel';
import { TRAP_HEAD } from './trap-head';

const HEDGEHOG_FRAG = `${TRAP_HEAD}
${HUB_STEEL}
void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(floor(u_view)) - ivec2(u_trap.xy);
  vec2 middle = u_trap.xy + 7.5, from = vec2(at) - 7.5, light = lightAt(middle);
  if (isFloor(frame)) {
    float shade = hubShade(from, light);
    if (shade <= 0.02) discard;
    o_color = vec4(0.0, 0.0, 0.0, shade);
    return;
  }
  if (!isTrap(frame) || at != clamp(at, ivec2(0), ivec2(15))) discard;
  uint code = texelFetch(u_hub, at + ivec2(0, int(u_trap.z) * 16), 0).r;
  if (code == 0u) discard;
  o_color = vec4(hubAt(Steel(inkOf(0xe9), inkOf(0xea), inkOf(0xef), inkOf(0xee)), code, from, light) * u_bright, 1.0);
}
`;

export { HEDGEHOG_FRAG };
