/* @layer bridge-wasm @kind data */
import { SNOW_HEAD } from './snow-head';

const DEPTH_FRAG = `${SNOW_HEAD}
uniform sampler2D u_hold;
uniform sampler2D u_field;
uniform vec2 u_origin;
uniform float u_amount;
uniform float u_isSnow;
out vec4 o_depth;

float flattened(float depth, float plain) {
  float bank = max(0.0, depth - plain), low = depth - bank;
  return min(low, 1.4) + max(0.0, low - 1.4) * 0.42 + bank * 1.2;
}

void main() {
  ivec2 at = ivec2(gl_FragCoord.xy) + ivec2(u_origin), size = textureSize(u_hold, 0);
  float row = floor(gl_FragCoord.y);
  if (at.x < 0 || at.y < 0 || at.x >= size.x || at.y >= size.y) { o_depth = vec4(0.0, row, 0.0, 0.0); return; }
  vec4 hold = texelFetch(u_hold, at, 0);
  vec2 field = texelFetch(u_field, at, 0).rg;
  bool isCarried = hold.a > 0.5, isGround = isCarried && hold.a < 1.5;
  if (u_isSnow < 0.5) {
    o_depth = vec4(isCarried ? hold.r * u_amount * (1.0 - field.r) + field.g : 0.0, row + hold.g, hold.a, field.r);
    return;
  }
  float plain = hold.r * clamp(pow(u_amount, 1.6) * 1.12 - hold.b * 0.12, 0.0, 1.0), depth = plain;
  if (isGround) {
    depth = max(0.0, depth + field.g);
    depth = max(depth * (1.0 - field.r), min(depth, 1.05));
  }
  if (depth < 1.0) depth = depth * 1.6 > hold.b + 0.06 ? max(depth, 0.6) : 0.0;
  if (isGround && depth > 1.4) depth = flattened(depth, plain);
  bool isCleared = isGround && field.g < 0.0;
  float moved = isCleared ? 0.36 + 0.12 * clamp(-field.g / max(plain, 0.5), 0.0, 1.0) : clamp(field.g, 0.0, 3.5) / 10.0;
  o_depth = vec4(depth, row + hold.g, hold.a + moved, field.r);
}
`;

export { DEPTH_FRAG };
