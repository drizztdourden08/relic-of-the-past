/* @layer bridge-wasm @kind config */
import { holeLifeGlsl } from './hole-life-glsl';
import { holeMistGlsl } from './hole-mist-glsl';
import { holeNoiseGlsl } from './hole-noise-glsl';

const holeFrag = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_picture, u_far, u_palette, u_below;
uniform highp usampler2D u_mask, u_wall;
uniform vec2 u_corner, u_camera, u_below_at;
uniform vec4 u_drawn, u_quarters;
uniform vec3 u_mist[3], u_glint;
uniform float u_step, u_bright, u_shown, u_hasBelow;
uniform int u_life;
in vec2 v_at;
out vec4 o_color;
const uint BACKDROP = 0u;
${holeNoiseGlsl}
${holeLifeGlsl}
${holeMistGlsl}
void main() {
  ivec2 frame = ivec2(v_at), pixel = frame + ivec2(u_corner);
  o_color = vec4(texelFetch(u_picture, ivec2(v_at * vec2(textureSize(u_picture, 0)) / vec2(textureSize(u_mask, 0))), 0).rgb, 1.0);
  if (any(lessThan(vec2(frame), u_drawn.xy)) || any(greaterThanEqual(vec2(frame), u_drawn.zw))) return;
  if (pixel != clamp(pixel, ivec2(0), ivec2(511)) || texelFetch(u_mask, frame, 0).r != BACKDROP) return;
  vec2 far = floor(texelFetch(u_far, pixel, 0).rg * 255.0 + 0.5);
  int quarter = (pixel.x >> 8) + (pixel.y >> 8) * 2;
  float share = u_shown * u_quarters[quarter];
  if (far.x > 0.5 && share > 0.0) o_color.rgb = mix(o_color.rgb, deepAt(vec2(pixel), far), share);
}`;

export { holeFrag };
