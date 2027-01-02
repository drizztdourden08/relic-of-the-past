/* @layer bridge-wasm @kind data */
import { SHADER_HEAD } from './shader-head';
import { SLIDING_FLOOR } from './sliding-floor';
import { SPIKE_INK } from './spike-ink';

const SHOW_FRAG = `${SHADER_HEAD}
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform usampler2D u_shown;
uniform usampler2D u_entries;
uniform usampler2D u_clean;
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
uniform float u_isRoom;
uniform vec4 u_footRows[49];
uniform vec4 u_shade;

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

bool isRaised(ivec2 at, ivec2 frame) {
  if (at != inside(at)) return false;
  if (u_isLiving < 0.5) return texelFetch(u_baked, at, 0).a < 0.75;
  vec4 still = texelFetch(u_under, at, 0);
  return still.a < 0.75 || still.b > 0.0 || (frame == clamp(frame, ivec2(0), textureSize(u_living, 0) - 1) && texelFetch(u_living, frame, 0).r > 0.0);
}

bool isHighAt(ivec2 frame) {
  return u_isLiving > 0.5 && frame == clamp(frame, ivec2(0), textureSize(u_living, 0) - 1) && texelFetch(u_living, frame, 0).b > 0.5;
}

float shadeAt(ivec2 at, ivec2 frame) {
  ivec2 way = ivec2(u_shade.xy);
  if (u_shade.z <= 0.0 || isRaised(at, frame)) return 1.0;
  if (isRaised(at + way, frame + way)) return 1.0 - u_shade.z;
  return isHighAt(frame + way * 2) ? 1.0 - u_shade.z * 0.55 : 1.0;
}

${SPIKE_INK}
${SLIDING_FLOOR}
float mostOf(vec3 color) { return max(color.r, max(color.g, color.b)); }

bool isCovered(vec3 color, vec3 before) { return mostOf(color) < 0.002 && mostOf(before * u_bright) > 0.03; }

void main() {
  ivec2 frame = ivec2(v_at), at = frame + ivec2(u_view);
  vec3 color = pictureAt(v_at);
  o_color = vec4(color, 1.0);
  if (u_size.x == 0.0) return;
  uvec2 owner = texelFetch(u_mask, frame, 0).rg;
  int tone = at == inside(at) ? toneOf(at, frame, owner) : 0;
  uint shown = shownAt(frame), clean = texelFetch(u_clean, inside(at), 0).r;
  if (at == inside(at) && isLifted(owner.r, shown)) {
    o_color.rgb = texelFetch(u_entries, at, 0).r >= SLIDING ? slidingAt(frame, at, owner, color) : (tone == 0 ? texelFetch(u_palette, ivec2(int(clean), 0), 0).rgb : toneAt(tone - 1)) * u_bright;
    return;
  }
  bool isLaid = owner.r <= 2u && at == inside(at) && clean != texelFetch(u_entries, at, 0).r;
  if ((tone == 0 && !isLaid) || (owner.r <= 2u && !isDrawn(shown, texelFetch(u_entries, inside(at), 0).r))) {
    if (u_isFirst < 0.5) discard;
    return;
  }
  if (texelFetch(u_entries, inside(at), 0).r >= SLIDING) {
    o_color.rgb = slidingAt(frame, at, owner, color);
    return;
  }
  vec3 before = texelFetch(u_palette, ivec2(int(shown), 0), 0).rgb;
  float share = distance(color, before * u_bright) > 0.03 ? u_mixed : 1.0;
  if (isCovered(color, before)) share = 0.0;
  if (u_isRoom > 0.5) share *= clamp(mostOf(color) / max(mostOf(before * u_bright), 0.004), 0.0, 1.0);
  vec3 ground = tone == 0 ? texelFetch(u_palette, ivec2(int(clean), 0), 0).rgb : toneAt(tone - 1);
  vec3 after = ground * (owner.r <= 2u ? shadeAt(at, frame) : 1.0);
  o_color.rgb = clamp(color + (after - before) * u_bright * share, 0.0, 1.0);
}
`;

export { SHOW_FRAG };
