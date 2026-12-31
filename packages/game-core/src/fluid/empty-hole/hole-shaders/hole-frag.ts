/* @layer bridge-wasm @kind config */
import { holeNoiseGlsl } from './hole-noise-glsl';
import { holeLifeGlsl } from './hole-life-glsl';
import { holeMistGlsl } from './hole-mist-glsl';

const holeFrag = `#version 300 es
precision highp float;
precision highp int;
uniform sampler2D u_mask;
uniform vec2 u_corner, u_camera;
uniform float u_step;
uniform vec3 u_wall, u_mist[3], u_glint;
uniform int u_life;
in vec2 v_at;
out vec4 o_color;
${holeNoiseGlsl}
${holeLifeGlsl}
${holeMistGlsl}
void main() {
  ivec2 pixel = ivec2(floor(v_at + u_corner));
  if (any(lessThan(pixel, ivec2(0))) || any(greaterThanEqual(pixel, ivec2(512)))) discard;
  vec2 far = floor(texelFetch(u_mask, pixel, 0).rg * 255.0 + 0.5);
  if (far.x < 0.5) discard;
  o_color = vec4(deepAt(vec2(pixel), far), 1.0);
}`;

export { holeFrag };
