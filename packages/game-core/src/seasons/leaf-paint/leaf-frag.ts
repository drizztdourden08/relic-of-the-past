/* @layer bridge-wasm @kind logic */
import { AIR_CAST } from '../../shadow-casting/gl-passes';
import { leafArt } from './leaf-art';
import { DRAWN_ROWS, FEET, TONES } from './leaf-paint.constants';

const leafFrag = (): string => `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
flat in ivec2 v_at;
flat in vec2 v_look;
flat in float v_foot;
flat in vec2 v_shade;
out vec4 o_color;
uniform usampler2D u_mask;
uniform usampler2D u_foot;
uniform vec2 u_view;
uniform vec2 u_frame;
uniform float u_scale;
uniform float u_isShade;
uniform float u_bright;
uniform vec3 u_tones[${TONES.length * 3}];
uniform vec4 u_feet[${FEET}];
const uint ART[${DRAWN_ROWS.length}] = uint[${DRAWN_ROWS.length}](${leafArt()});
const uint SPRITE = 6u;
const uint OVERLAY = 3u;

bool isHidden(ivec2 frame) {
  uvec2 owner = texelFetch(u_mask, frame, 0).rg;
  ivec2 at = frame + ivec2(u_view), size = textureSize(u_foot, 0);
  if (any(lessThan(at, ivec2(0))) || any(greaterThanEqual(at, size)) || (owner.r > OVERLAY && owner.r != SPRITE)) return true;
  float standing = float(texelFetch(u_foot, at, 0).r);
  if (standing > v_foot + 1.0) return true;
  if (owner.r != SPRITE) return u_isShade > 0.5 && standing > 0.0;
  return u_isShade > 0.5 || owner.g == ${AIR_CAST} || (owner.g > 0u && owner.g < ${FEET}u && u_feet[owner.g].x > v_foot + 1.0);
}

void main() {
  ivec2 frame = ivec2(gl_FragCoord.x / u_scale, u_frame.y - gl_FragCoord.y / u_scale), part = frame - v_at + ivec2(1, 2);
  if (any(lessThan(part, ivec2(0))) || any(greaterThan(part, ivec2(3)))) discard;
  uint tone = ART[int(v_look.y)] >> uint((part.y * 4 + part.x) * 2) & 3u;
  vec2 round = (vec2(part) - 1.5) / vec2(2.2, 1.5);
  bool isSoft = u_isShade > 0.5 && v_shade.y > 0.5;
  if (isSoft ? dot(round, round) > 1.0 : tone == 0u) discard;
  if (isHidden(frame)) discard;
  if (u_isShade > 0.5) { o_color = vec4(vec3(0.02, 0.03, 0.08) * u_bright, v_shade.x); return; }
  o_color = vec4(u_tones[int(v_look.x) * 3 + int(tone) - 1] * u_bright, 1.0);
}
`;

export { leafFrag };
