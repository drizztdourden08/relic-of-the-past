/* @layer bridge-wasm @kind data */
import { AIR_CAST } from '../../shadow-casting/gl-passes';
import { SHOW_HEAD } from './show-head';
import { SNOW_HEAD } from './snow-head';
import { SNOW_LAY } from './snow-lay';
import { SNOW_STALKS } from './snow-stalks';
import { SNOW_TONE } from './snow-tone';

const SHOW_FRAG = `${SNOW_HEAD}${SHOW_HEAD}${SNOW_TONE}${SNOW_STALKS}${SNOW_LAY}
Laid groundLaid(ivec2 at, vec2 world, uint layer, vec3 color) {
  vec4 own = snowAt(at);
  if (int(lookAt(at).r + 0.5) == FREE) return bare();
  int stalk = layer <= GROUND_LAYER && u_amount > 0.02 && own.b < 1.5 ? stalkAt(ivec2(world), at) : 0;
  if (stalk > 0) return Laid(stalkColor(stalk), 1.0, 0.0, true);
  Laid laid = coverLaid(at, world, own, false, layer == 0u ? -10000.0 : own.g, color);
  if (!laid.isLaid && own.b < 0.5) laid = eavesLaid(at, world, color);
  return laid;
}

bool isTallNear(ivec2 at) {
  for (int step = 0; step < 4; step += 1) if (int(lookAt(at + ivec2(step * 3 - 4, step % 2 * 2)).r + 0.5) == TALL) return true;
  return false;
}

Laid tuftLaid(ivec2 at, float foot) {
  int ink = int(texelFetch(u_entries, at, 0).r) - TUFT_INK;
  if (ink < 0 || ink > 2 || float(at.y) < foot - TUFT_ROWS || !isTallNear(at)) return bare();
  if (ink == 2) return Laid(stalkColor(2), 1.0, 0.0, true);
  return snowLaid(ink + 1, toneColor(ink + 1));
}

Laid capLaid(ivec2 at, vec2 world, uint number, vec4 body) {
  if (body.z < 0.3 || float(at.y) > body.w) return bare();
  float deep = body.z + (drift(vec2(world.x, 9.0), 3.0, 62) - 0.5) * 1.3;
  for (int up = 1; float(up) - 0.5 <= deep && up < 9; up += 1) {
    uvec2 above = texelFetch(u_mask, clamp(at - ivec2(0, up), ivec2(0), textureSize(u_mask, 0) - 1), 0).rg;
    if (above.r == BODY && above.g == number) continue;
    bool isRim = float(up) + 0.5 > deep;
    int tone = isRim ? 4 : min(3, up / 2 + (chance(ivec2(world), 63) > 0.72 ? 1 : 0));
    return snowLaid(tone, toneColor(tone));
  }
  return bare();
}

Laid bodyLaid(ivec2 at, vec2 world, int number, vec3 color) {
  vec4 body = u_bodies[clamp(number, 0, 63)];
  if (body.x < NOWHERE) return bare();
  Laid cap = capLaid(at, world, uint(number), body);
  if (cap.isLaid) return cap;
  Laid tuft = tuftLaid(at, body.x);
  if (tuft.isLaid) return tuft;
  Laid sunk = sunkLaid(float(at.y) + 1.0, body.y + (drift(vec2(world.x, 3.0), 3.0, 61) - 0.5) * 1.1);
  if (sunk.isLaid) return sunk;
  return coverLaid(at, world, snowAt(at), true, body.x, color);
}

Laid looseLaid(vec2 world, uint layer, vec3 color, uint row) {
  bool isCrown = row == CROWN_ROW, isGreen = color.g > max(color.r, color.b) * (row == GROUND_ROW || row == PLANT_ROW ? 1.08 : 1.5);
  if (layer > 2u || u_amount < 0.3 || !(isCrown || isGreen || (u_isSnow < 0.5 && row == GROUND_ROW))) return bare();
  if (u_isSnow < 0.5) return Laid(toneColor(2), 0.62, 5.0, true);
  if (isCrown && drift(world, 9.0, 81) * 0.7 + drift(world, 4.0, 82) * 0.3 < 0.4) return bare();
  int tone = int(clamp(floor(1.5 + (hill(world) - 0.5) * 3.2 + (isCrown ? 0.8 : 0.0)), 0.0, 4.0));
  return snowLaid(tone, toneColor(tone));
}

Laid laidAt(ivec2 at, uvec2 mask, vec3 color) {
  vec2 world = vec2(at) + u_origin + u_home;
  bool isBody = mask.r == BODY;
  if (u_isBare > 0.5 && !isBody) return looseLaid(world, mask.r, color, texelFetch(u_entries, at, 0).r / 16u);
  if (u_isSnow < 0.5 && isBody) return bare();
  if (u_isSnow < 0.5) return ashLaid(at, world);
  if (isBody && mask.g == ${AIR_CAST}) return bare();
  if (isBody) return bodyLaid(at, world, int(mask.g), color);
  return groundLaid(at, world, mask.r, color);
}

vec3 underVeil(vec3 full, vec3 paint, ivec2 at) {
  vec3 before = texelFetch(u_palette, ivec2(int(texelFetch(u_entries, at, 0).r), 0), 0).rgb;
  return clamp(full + (paint - before) * u_veil, 0.0, 1.0);
}

void main() {
  ivec2 at = ivec2(v_at);
  vec2 place = vec2(at) + u_origin;
  uvec2 mask = texelFetch(u_mask, at, 0).rg;
  vec3 color = texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb;
  o_color = vec4(color, 1.0);
  bool isInside = all(greaterThanEqual(place, vec2(0.0))) && all(lessThan(place, u_size));
  if (!isInside && u_isFirst < 0.5) discard;
  bool isVeiled = u_veil < 0.99;
  if (!isInside || (mask.r == OVERLAY && !isVeiled) || mask.r == HUD || mask.r == GAP || u_bright < 0.02) return;
  vec3 full = min(vec3(1.0), color / u_bright);
  Laid laid = laidAt(at, mask, full);
  if (!laid.isLaid) return;
  vec3 paint = mix(full, laid.mark > 0.0 && u_isSnow > 0.5 ? seasoned(laid.color) : laid.color, laid.share);
  o_color = vec4((isVeiled ? underVeil(full, paint, at) : paint) * u_bright, 1.0 - laid.mark * u_isMarked / 255.0);
}
`;

export { SHOW_FRAG };
