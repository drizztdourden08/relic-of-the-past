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
uniform sampler2D u_under;
uniform sampler2D u_living;
uniform vec2 u_view;
uniform float u_isFirst;
uniform float u_isLiving;
uniform float u_bright;
uniform float u_mixed;
uniform vec4 u_footRows[49];

int byteOf(float part) { return int(part * 255.0 + 0.5); }
vec3 toneAt(int tone) { return texelFetch(u_tones, ivec2(tone & 255, tone >> 8), 0).rgb; }

bool isBefore(uvec2 owner, ivec2 frame, vec4 living) {
  return owner.r == 6u && owner.g > 0u && owner.g < 49u && living.b > 0.5 && float(frame.y + byteOf(living.g)) > u_footRows[int(owner.g)].x;
}

int toneOf(ivec2 at, ivec2 frame, uvec2 owner) {
  bool isGround = owner.r <= 2u;
  vec4 whole = texelFetch(u_baked, at, 0), still = texelFetch(u_under, at, 0), living = texelFetch(u_living, frame, 0);
  if (u_isLiving < 0.5) return isGround ? byteOf(whole.r) + byteOf(whole.g) * 256 : 0;
  if (!isGround) return isBefore(owner, frame, living) ? byteOf(living.r) : 0;
  if (still.b > 0.0) return byteOf(still.b);
  return living.r > 0.0 ? byteOf(living.r) : byteOf(still.r) + byteOf(still.g) * 256;
}

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  vec3 color = texelFetch(u_picture, frame, 0).rgb;
  o_color = vec4(color, 1.0);
  uvec2 owner = texelFetch(u_mask, frame, 0).rg;
  int tone = at == inside(at) ? toneOf(at, frame, owner) : 0;
  uint shown = texelFetch(u_shown, frame, 0).r;
  if (tone == 0 || (owner.r <= 2u && shown != texelFetch(u_entries, at, 0).r)) {
    if (u_isFirst < 0.5) discard;
    return;
  }
  vec3 before = texelFetch(u_palette, ivec2(int(shown), 0), 0).rgb;
  float share = distance(color, before * u_bright) > 0.03 ? u_mixed : 1.0;
  o_color.rgb = clamp(color + (toneAt(tone - 1) - before) * u_bright * share, 0.0, 1.0);
}
`;

export { SHOW_FRAG };
