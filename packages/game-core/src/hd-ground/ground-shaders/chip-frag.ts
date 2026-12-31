/* @layer bridge-wasm @kind data */
import { WIND_GLSL } from '../../wind-now';
import { DICE } from './dice';

const CHIP_FRAG = `#version 300 es
precision highp float;
precision highp int;
const int CHIPS = 12;
const float LIGHT = 0.0;
const float PALE = 12.0;
const float DARK = 13.0;
const float FALL = 190.0;
in vec2 v_at;
out vec4 o_color;
uniform vec4 u_cuts[12];
uniform vec2 u_view;
${WIND_GLSL}${DICE}
bool isOnChip(vec2 off, vec2 way, float size) { return abs(dot(off, way)) <= size && abs(dot(off, vec2(-way.y, way.x))) < 0.6; }

vec4 chipAt(vec2 world, vec4 cut, ivec2 own) {
  float turn = chance(own, 160) * 6.283, fast = 10.0 + 34.0 * chance(own, 161), up = 50.0 + 48.0 * chance(own, 162), age = cut.z - chance(own, 163) * 0.05;
  float land = 2.0 * up / FALL, flown = clamp(age, 0.0, land);
  if (age < 0.0 || age > land + 0.12 + 0.3 * chance(own, 164)) return vec4(-1.0);
  float height = max(0.0, up * flown - 0.5 * FALL * flown * flown);
  vec2 start = cut.xy + vec2(chance(own, 165), chance(own, 166)) * 12.0 - 6.0;
  vec2 foot = start + vec2(cos(turn), sin(turn) * 0.6) * fast * flown + u_windWay * u_windSize.y * 14.0 * flown;
  float spin = floor((chance(own, 167) * 6.283 + (chance(own, 168) - 0.5) * 26.0 * flown) / 0.7854) * 0.7854;
  vec2 way = vec2(cos(spin), sin(spin)), off = floor(world) - floor(foot - vec2(0.0, height));
  float size = 1.3 + chance(own, 169) * 1.6;
  if (isOnChip(off, way, size)) return vec4(chance(own, 170) < 0.7 ? LIGHT : PALE, height, 1.0, 1.0);
  return isOnChip(off - vec2(0.0, 1.0), way, size) ? vec4(DARK, height, 1.0, 1.0) : vec4(-1.0);
}

void main() {
  vec2 world = v_at + u_view;
  for (int at = 0; at < 12; at += 1) {
    vec4 cut = u_cuts[at];
    if (cut.w < 0.5 || abs(world.x - cut.x) > 60.0 || abs(world.y - cut.y) > 60.0) continue;
    for (int chip = 0; chip < CHIPS; chip += 1) {
      vec4 found = chipAt(world, cut, ivec2(int(cut.x) * 7 + chip, int(cut.y) * 5 + chip * 31));
      if (found.x < 0.0) continue;
      o_color = vec4((found.x + 1.0) / 255.0, (found.y + 1.0) / 255.0, 1.0, 1.0);
      return;
    }
  }
  discard;
}
`;

export { CHIP_FRAG };
