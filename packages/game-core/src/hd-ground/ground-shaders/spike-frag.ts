/* @layer bridge-wasm @kind data */
import { SHADER_HEAD } from './shader-head';
import { SPIKE_BLOCK } from './spike-block';
import { SPIKE_INK } from './spike-ink';
import { SPIKE_RISE } from './spike-rise';

const SPIKE_FRAG = `${SHADER_HEAD}
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform usampler2D u_entries;
uniform sampler2D u_palette;
uniform vec4 u_lamps[16];
uniform vec2 u_view;
uniform float u_bright;
uniform float u_mixed;
uniform float u_beat;
${SPIKE_INK}
uint entryAt(ivec2 at) { return at == inside(at) ? texelFetch(u_entries, at, 0).r : 0u; }
bool isField(ivec2 at) { return entryAt(at) == SPIKES; }
vec3 metal(int ink) { return texelFetch(u_palette, ivec2(int(SPIKE_ROW) * 16 + ink, 0), 0).rgb; }
float topOf(vec3 color) { return max(color.r, max(color.g, color.b)); }
float diceAt(ivec2 at) { return fract(sin(dot(vec2(at), vec2(12.9898, 78.233))) * 43758.5453); }

vec2 lightAt(vec2 at) {
  vec2 way = vec2(-0.0035, -0.0025);
  for (int lamp = 0; lamp < 16; lamp += 1) {
    vec2 far = u_lamps[lamp].xy - at;
    way += u_lamps[lamp].z * far / (dot(far, far) + 400.0);
  }
  return normalize(way);
}
${SPIKE_RISE}
${SPIKE_BLOCK}
void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  uint shown = shownAt(frame), entry = entryAt(at);
  bool isBare = isLifted(texelFetch(u_mask, frame, 0).r, shown);
  if (at != inside(at) || entry == NEVER || texelFetch(u_mask, frame, 0).r > 2u || !(isBare || isDrawn(shown, entry))) discard;
  vec4 spike = entry > SPIKES ? blockAt(at, entry, shown & 15u) : fieldAt(at);
  if (spike.a <= 0.0) discard;
  vec3 color = texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb;
  vec3 before = texelFetch(u_palette, ivec2(int(shown), 0), 0).rgb * u_bright;
  float share = isBare ? 1.0 : (distance(color, before) > 0.03 ? u_mixed : 1.0) * clamp(topOf(color) / max(topOf(before), 0.004), 0.0, 1.0);
  o_color = vec4(spike.rgb * u_bright * share, spike.a);
}
`;

export { SPIKE_FRAG };
