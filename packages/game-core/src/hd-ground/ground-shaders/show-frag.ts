/* @layer bridge-wasm @kind data */
import { SHADER_HEAD } from './shader-head';

const SHOW_FRAG = `${SHADER_HEAD}
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform usampler2D u_entries;
uniform sampler2D u_baked;
uniform sampler2D u_tones;
uniform sampler2D u_palette;
uniform vec2 u_view;
uniform float u_isFirst;
uniform float u_bright;
uniform float u_mixed;

vec3 toneAt(int tone) { return texelFetch(u_tones, ivec2(tone & 255, tone >> 8), 0).rgb; }

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  vec3 color = texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb;
  o_color = vec4(color, 1.0);
  bool isHere = at == inside(at) && texelFetch(u_mask, frame, 0).r <= 2u;
  vec4 baked = isHere ? texelFetch(u_baked, at, 0) : vec4(0.0);
  int tone = int(baked.r * 255.0 + 0.5) + int(baked.g * 255.0 + 0.5) * 256;
  uint entry = tone > 0 ? texelFetch(u_entries, at, 0).r : 0u;
  if (tone == 0 || texelFetch(u_shown, frame, 0).r != entry) {
    if (u_isFirst < 0.5) discard;
    return;
  }
  vec3 before = texelFetch(u_palette, ivec2(int(entry), 0), 0).rgb;
  float share = distance(color, before * u_bright) > 0.03 ? u_mixed : 1.0;
  o_color.rgb = clamp(color + (toneAt(tone - 1) - before) * u_bright * share, 0.0, 1.0);
}
`;

export { SHOW_FRAG };
