/* @layer bridge-wasm @kind data */
import { LAND_FOLD } from '../../land-end/land-fold';
import { LAND_PAST } from '../../land-end/land-past';

const WEATHER_HEAD = `#version 300 es
precision highp float;
precision highp usampler2D;
in vec2 v_at;
out vec4 o_color;
uniform sampler2D u_picture;
uniform usampler2D u_mask;
uniform sampler2D u_lit;
uniform vec2 u_frame;
uniform vec2 u_world;
uniform vec2 u_push;
uniform vec2 u_drift;
uniform vec4 u_flash;
uniform float u_time;
uniform float u_zoom;
uniform float u_rain;
uniform float u_open;
uniform float u_goesOn;
${LAND_PAST}${LAND_FOLD}

float hash(vec2 at) {
  vec3 p = fract(vec3(at.xyx) * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float noise(vec2 at) {
  vec2 cell = floor(at);
  vec2 f = fract(at);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.0, 0.0)), f.x), mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0)), f.x), f.y);
}
uint layerAt(vec2 frame) {
  uint layer = texelFetch(u_mask, ivec2(clamp(frame, vec2(0.0), u_frame - 1.0)), 0).r;
  bool isLand = u_goesOn > 0.5 && layer != 4u && layer != 6u && isPast(frame);
  return isLand ? 1u : layer;
}
bool isBare(uint layer) { return layer == 4u || layer == 5u; }
`;

export { WEATHER_HEAD };
