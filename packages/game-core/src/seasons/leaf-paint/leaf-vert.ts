/* @layer bridge-wasm @kind data */
import { WIND_GLSL } from '../../wind-now';

const LEAF_VERT = `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;
layout(location = 0) in vec4 a_place;
layout(location = 1) in vec4 a_look;
uniform vec2 u_view;
uniform vec2 u_frame;
uniform float u_scale;
uniform vec2 u_home;
uniform vec4 u_sun;
uniform float u_isShade;
uniform float u_lying;
uniform float u_seconds;
uniform usampler2D u_over;
flat out ivec2 v_at;
flat out vec2 v_look;
flat out float v_foot;
flat out vec2 v_shade;
${WIND_GLSL}
float own(float turn) { return fract(sin((float(gl_VertexID) + turn) * 12.9898) * 43758.5453); }

bool isShaded(vec2 at) {
  ivec2 size = textureSize(u_over, 0);
  for (int step = 1; step <= 12; step += 1) {
    float up = float(step) * 4.0;
    ivec2 cell = ivec2(at - u_sun.xy * up);
    if (any(lessThan(cell, ivec2(0))) || any(greaterThanEqual(cell, size))) return false;
    if (float(texelFetch(u_over, cell, 0).r) > up) return true;
  }
  return false;
}

vec2 rocked(vec2 place) {
  float speed = length(windAt(place + u_home).xy), loose = smoothstep(0.05, 0.32, speed) * (0.4 + 0.6 * own(7.0)), first = own(0.0);
  float swing = sin(u_seconds * (3.2 + 3.0 * first) + first * 40.0) * loose, kind = floor(a_look.y / 4.0) * 4.0;
  if (swing > 0.30) v_look.y = kind + (first < 0.5 ? 1.0 : 3.0);
  if (own(floor(u_seconds * 0.5 + first * 9.0)) > 1.0 - loose * 0.06) v_look.y = kind + 2.0;
  return swing > 0.42 ? place + sign(u_windWay) * step(0.38, abs(u_windWay)) : place;
}

vec2 afloat(vec2 place) {
  float first = own(0.0), beat = u_seconds * (1.3 + 0.8 * first) + first * 40.0, rock = sin(beat), kind = floor(a_look.y / 4.0) * 4.0;
  v_look.y = kind + (rock > 0.45 ? 1.0 : rock < -0.45 ? 3.0 : 0.0);
  return place + vec2(0.0, step(0.5, sin(beat * 0.71 + 2.0)));
}

vec2 shadeOf(vec2 place, float high) {
  bool hasSun = u_sun.w > 0.25;
  vec2 side = sign(u_sun.xy) * step(0.38 * length(u_sun.xy), abs(u_sun.xy)), at = place;
  if (high < 1.5) {
    at += hasSun ? side : vec2(0.0, 1.0);
    v_shade = vec2(hasSun ? 0.56 : 0.34, 0.0);
  } else {
    float far = clamp(high / 42.0, 0.0, 1.0);
    at += u_sun.xy * high;
    v_shade = vec2(hasSun ? mix(0.52, 0.20, far) : mix(0.24, 0.0, min(1.0, far * 4.0)), high > 9.0 ? 1.0 : 0.0);
  }
  if (hasSun && isShaded(at)) v_shade.x *= high < 1.5 ? 0.4 : 0.0;
  return at;
}

void main() {
  v_look = a_look.xy;
  v_shade = vec2(0.0);
  float high = a_place.z;
  bool isAfloat = a_look.z > 0.5;
  vec2 place = a_look.w > 0.5 ? rocked(a_place.xy) : isAfloat ? afloat(a_place.xy) : a_place.xy;
  if (u_isShade > 0.5) place = shadeOf(place, high);
  if (isAfloat) v_shade.x *= 0.55;
  v_foot = place.y;
  v_at = ivec2(floor(vec2(place.x, place.y - (u_isShade > 0.5 ? 0.0 : high)) - u_view));
  vec2 middle = (vec2(v_at) + 0.5) / u_frame * 2.0 - 1.0;
  bool isLeftOut = fract(float(gl_VertexID) * 0.61803) > u_lying || (u_isShade > 0.5 && v_shade.x < 0.02);
  gl_Position = isLeftOut ? vec4(9.0) : vec4(middle.x, -middle.y, 0.0, 1.0);
  gl_PointSize = 7.0 * u_scale;
}
`;

export { LEAF_VERT };
