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
const float CELL = 2.0;
const vec2 CELLS = vec2(512.0, 256.0);
uniform vec3 u_rain;
${RAIN_LANDING}${RAIN_PUSH}
float heightAt(vec2 cell) {
  vec2 inside = cell - u_before;
  if (any(lessThan(inside, vec2(0.0))) || any(greaterThanEqual(inside, CELLS))) return 0.0;
  return texelFetch(u_from, ivec2(mod(cell, CELLS)), 0).r;
}

void main() {
  vec2 cell = u_window + mod(floor(v_at) - u_window, CELLS);
  vec2 inside = cell - u_before;
  bool isNew = any(lessThan(inside, vec2(0.0))) || any(greaterThanEqual(inside, CELLS));
  vec2 here = isNew ? vec2(0.0) : texelFetch(u_from, ivec2(floor(v_at)), 0).rg;
  float around = heightAt(cell + vec2(1.0, 0.0)) + heightAt(cell - vec2(1.0, 0.0)) + heightAt(cell + vec2(0.0, 1.0)) + heightAt(cell - vec2(0.0, 1.0));
  float next = mix(around * 0.5 - here.g, around * 0.25, 0.10) * 0.978;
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
  bool isArea =all(greaterThanEqual(area, vec2(0.0))) && all(lessThan(area, u_size));
  if (isArea && texture(u_field, area / u_size).r < 0.5) next *= 0.25;
  o_color = vec4(clamp(next, -1.5, 1.5), here.r, 0.0, 1.0);
}
`;

export { RIPPLE_FRAG };
