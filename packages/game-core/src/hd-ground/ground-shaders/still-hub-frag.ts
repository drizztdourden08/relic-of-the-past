/* @layer bridge-wasm @kind data */
import { HUB_STEEL } from './hub-steel';
import { LAMP_LIGHT } from './lamp-light';
import { SHADER_HEAD } from './shader-head';
import { SPIKE_INK } from './spike-ink';

const STILL_HUB_FRAG = `${SHADER_HEAD}
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform usampler2D u_entries;
uniform sampler2D u_palette;
uniform vec2 u_view;
uniform float u_bright;
uniform float u_restStep;
const float DIMMED = 0.8;
const ivec2 BESIDE[4] = ivec2[4](ivec2(0, -3), ivec2(3, 0), ivec2(-3, 0), ivec2(0, 3));
${LAMP_LIGHT}
${SPIKE_INK}
vec3 inkOf(int ink) { return texelFetch(u_palette, ivec2(ink, 0), 0).rgb; }
${HUB_STEEL}
uint entryAt(ivec2 at) { return at == inside(at) ? texelFetch(u_entries, at, 0).r : 0u; }
bool isBlock(uint entry) { return entry > SPIKES && entry != NEVER; }

ivec2 cornerOf(ivec2 at, uint entry) {
  int part = int((entry - SPIKES - 1u) & 3u);
  return (at >> 3 << 3) - ivec2(part & 1, part >> 1) * 8;
}

bool isGone(ivec2 frame, uint entry) {
  if (frame != clamp(frame, ivec2(0), textureSize(u_mask, 0) - 1)) return false;
  uint owner = texelFetch(u_mask, frame, 0).r, shown = shownAt(frame);
  return owner <= 2u && !isDrawn(shown, entry) && !isLifted(owner, shown);
}

float shadeBeside(ivec2 at) {
  float shade = 0.0;
  for (int way = 0; way < 4; way += 1) {
    ivec2 there = at + BESIDE[way];
    uint entry = entryAt(there);
    if (!isBlock(entry) || isGone(there - ivec2(u_view), entry)) continue;
    vec2 middle = vec2(cornerOf(there, entry)) + 7.5;
    shade = max(shade, hubShade(vec2(at) - middle, lightAt(middle)));
  }
  return shade;
}

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  uint owner = texelFetch(u_mask, frame, 0).r, entry = entryAt(at), shown = shownAt(frame);
  if (at != inside(at) || owner > 2u) discard;
  float shade = 0.0;
  if (!isBlock(entry)) {
    shade = shadeBeside(at);
  } else {
    if (!isDrawn(shown, entry) && !isLifted(owner, shown)) discard;
    ivec2 corner = cornerOf(at, entry);
    vec2 middle = vec2(corner) + 7.5, from = vec2(at) - middle, light = lightAt(middle);
    uint code = texelFetch(u_hub, at - corner + ivec2(0, int(u_restStep) * 16), 0).r;
    if (code > 0u) {
      o_color = vec4(hubAt(Steel(inkOf(0x31), inkOf(0x32), inkOf(0x33), inkOf(0x34)), code, from, light) * u_bright * (code >> 4 == HUB_SPIKE ? 1.0 : DIMMED), 1.0);
      return;
    }
    shade = max(hubShade(from, light), shadeBeside(at));
  }
  if (shade <= 0.02) discard;
  o_color = vec4(0.0, 0.0, 0.0, shade);
}
`;

export { STILL_HUB_FRAG };
