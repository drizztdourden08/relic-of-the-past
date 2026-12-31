/* @layer bridge-wasm @kind data */
import { LAMP_SHARE } from './lamp-share';
import { STANDS_AT } from './stands-at';

const BEAM_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_beam;
uniform highp sampler2D u_surface;
uniform highp sampler2D u_plan;
uniform sampler2D u_glass;
uniform vec2 u_size;
uniform vec2 u_face;
uniform vec2 u_middle;
uniform float u_foot;
uniform float u_lean;
uniform float u_steep;
uniform float u_soft;
uniform float u_hasGlass;
uniform vec3 u_sunlight;
uniform vec3 u_skylight;
uniform float u_doorway;
uniform vec3 u_doorlight;
const float SILL = 26.0;
const float SKY_REACH = 150.0;
const float DOOR_REACH = 88.0;
const float FADES_FROM = 56.0;
const float FARTHEST = 200.0;
const float SOFTER = 0.7;
const float SOFT_END = 7.0;
const float STEEPEST = 1.25;
${STANDS_AT}
${LAMP_SHARE}
vec3 paneAt(vec2 ground, float height, out vec3 pane, out float into) {
  vec2 along = abs(u_face.yx);
  into = dot(ground, u_face) - u_foot;
  float up = max(0.0, height) + into * u_steep;
  float side = dot(ground, along) - u_lean * into;
  vec2 at = along * side + u_face * (u_foot - up);
  pane = vec3(along * side + u_face * (u_foot + 2.0), max(up, 2.0));
  if (into <= 0.0 || into > FARTHEST) return vec3(0.0);
  float far = smoothstep(FADES_FROM, FARTHEST, into);
  float lod = log2(1.0 + (4.0 + into) * u_soft * (1.0 + SOFTER * far));
  vec2 end = u_face * SOFT_END * smoothstep(40.0, 110.0, into) / u_size;
  vec3 through = textureLod(u_glass, at / u_size, lod).rgb * 0.5;
  through = (through + (textureLod(u_glass, at / u_size - end, lod).rgb + textureLod(u_glass, at / u_size + end, lod).rgb) * 0.25) * (1.0 - far);
  float grey = dot(through, vec3(0.3, 0.55, 0.15));
  return max(vec3(0.0), mix(vec3(grey), through, 1.7));
}

vec3 doorLight(vec3 from, vec3 normal) {
  vec2 along = abs(u_face.yx);
  float into = dot(from.xy, u_face) - u_foot, ahead = max(into, 0.0);
  if (u_doorway <= 0.0 || into > DOOR_REACH || into < -34.0) return vec3(0.0);
  float wide = u_doorway + ahead * 0.32, soft = 2.0 + ahead * 0.18;
  float cover = 1.0 - smoothstep(wide - soft, wide + soft, abs(dot(from.xy - u_middle, along)));
  float share = cover * (1.0 - smoothstep(-24.0, DOOR_REACH, into)) * smoothstep(-34.0, -26.0, into);
  if (share < 0.004) return vec3(0.0);
  vec3 way = normalize(vec3(-u_face, 0.7)), door = vec3(along * u_middle + u_face * (u_foot + 1.0), 14.0);
  return u_doorlight * share * clamp(dot(normal, way) / way.z, 0.0, STEEPEST) * (into > 2.0 ? open(from, door, 30) : 1.0);
}

void main() {
  vec4 surface = texelFetch(u_surface, ivec2(v_at), 0);
  vec3 normal = vec3(surface.zw, sqrt(max(0.0, 1.0 - dot(surface.zw, surface.zw))));
  vec3 from = standsAt(v_at, surface), pane;
  float into;
  vec3 beam = vec3(0.0), haze = vec3(0.0);
  if (u_hasGlass > 0.5) {
    beam = paneAt(from.xy, from.z, pane, into);
    vec3 way = normalize(vec3(-u_face - abs(u_face.yx) * u_lean, u_steep));
    if (max(beam.r, max(beam.g, beam.b)) > 0.004) beam *= clamp(dot(normal, way) / way.z, 0.0, STEEPEST) * open(from, pane, 30);
    for (int step = 1; step <= 7; step += 1) {
      float height = float(step) * 5.0;
      vec3 there;
      haze += paneAt(v_at + vec2(0.0, height), height, there, into) * smoothstep(150.0, 20.0, into);
    }
  }
  vec3 sill = vec3(abs(u_face.yx) * u_middle + u_face * (u_foot + 1.0), SILL);
  vec3 lifted = from + vec3(normal.xy * 1.6, 0.0);
  float sky = lampShare(lifted, normal, sill, SKY_REACH);
  o_beam = vec4(beam * u_sunlight + haze / 7.0 * u_sunlight * 0.2 + u_skylight * sky + doorLight(from, normal), 1.0);
}
`;

export { BEAM_FRAG };
