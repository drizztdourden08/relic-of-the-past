/* @layer bridge-wasm @kind data */
import { RAIN_LANDING, RAIN_PUSH } from '../../hd-weather/weather-gl/rain-landing';

const RIPPLE_FRAG = `#version 300 es
precision highp float;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_from;
uniform sampler2D u_field;
uniform vec2 u_window;
uniform vec2 u_before;
uniform vec2 u_home;
uniform vec2 u_size;
uniform float u_pushes;
uniform vec4 u_push[24];
uniform vec4 u_wakes[16];
uniform vec4 u_ways[16];
const float WAKE_PULL = 0.045;
const float WAKE_KEPT = 0.982;
const float WAKE_SPREAD = 0.028;
const float CELL = 2.0;
const vec2 CELLS = vec2(512.0, 256.0);
uniform vec3 u_rain;
${RAIN_LANDING}${RAIN_PUSH}
vec2 heightAt(vec2 cell) {
  vec2 inside = cell - u_before;
  if (any(lessThan(inside, vec2(0.0))) || any(greaterThanEqual(inside, CELLS))) return vec2(0.0);
  return texelFetch(u_from, ivec2(mod(cell, CELLS)), 0).rb;
}

float pulled(vec2 world) {
  float sum = 0.0;
  for (int at = 0; at < 16; at += 1) {
    vec4 wake = u_wakes[at];
    if (wake.z <= 0.0) break;
    vec2 way = (world - wake.xy) * vec2(1.0, 1.35) / wake.z;
    float reach = dot(way, way);
    if (reach < 9.0) sum += wake.w * dot(way, u_ways[at].xy) * exp(-reach * 1.1);
  }
  return sum;
}

void main() {
  vec2 cell = u_window + mod(floor(v_at) - u_window, CELLS);
  vec2 inside = cell - u_before;
  bool isNew = any(lessThan(inside, vec2(0.0))) || any(greaterThanEqual(inside, CELLS));
  vec4 here = isNew ? vec4(0.0) : texelFetch(u_from, ivec2(floor(v_at)), 0);
  vec2 around = heightAt(cell + vec2(1.0, 0.0)) + heightAt(cell - vec2(1.0, 0.0)) + heightAt(cell + vec2(0.0, 1.0)) + heightAt(cell - vec2(0.0, 1.0));
  float next = mix(around.x * 0.5 - here.g, around.x * 0.25, 0.10) * 0.978;
  float wake = here.b + (here.b - here.a) * WAKE_KEPT + WAKE_PULL * (around.y - 4.0 * here.b);
  vec2 world = (cell + 0.5) * CELL, area = world - u_home;
  if (u_pushes > 0.5) {
    for (int at = 0; at < 24; at += 1) {
      vec4 push = u_push[at];
      if (push.z <= 0.0) break;
      vec2 way = (world - push.xy) * vec2(1.0, 1.7) / push.z;
      next += push.w * exp(-dot(way, way) * 1.6);
    }
  }
  if (u_rain.x > 0.0) next += rainPush(world, u_rain);
  wake = mix(wake + pulled(world), around.y * 0.25, WAKE_SPREAD) * 0.991;
  bool isArea = all(greaterThanEqual(area, vec2(0.0))) && all(lessThan(area, u_size));
  if (isArea && texture(u_field, area / u_size).r < 0.5) { next *= 0.25; wake *= 0.6; }
  o_color = vec4(clamp(next, -1.5, 1.5), here.r, clamp(wake, -1.2, 1.2), here.b);
}
`;

export { RIPPLE_FRAG };
