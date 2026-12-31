/* @layer bridge-wasm @kind data */
import { COAL_FIRE_GLSL } from './coal-fire-glsl';
import { FIRE_COMMON_GLSL } from './fire-common-glsl';
import { MODERN_FIRE_GLSL } from './modern-fire-glsl';
import { PIXEL_FIRE_GLSL } from './pixel-fire-glsl';

const FIRE_FRAG = `${FIRE_COMMON_GLSL}
${PIXEL_FIRE_GLSL}
${MODERN_FIRE_GLSL}
${COAL_FIRE_GLSL}
void main() {
  vec2 cell = floor(v_at) + 0.5, area = u_modern > 0.5 ? v_at : cell, at = local(area - v_root.xy);
  if (isHidden(cell)) discard;
  float size = fract(v_shape.z) * 1.0101;
  vec3 art = texture(u_picture, (cell - u_view) / u_frame).rgb;
  if (depthOf() == 3.0) { o_color = coalFire(at, cell, art, size) * u_strength; return; }
  vec4 bed = isInBed(cell) ? emberAt(at, area, art, size) : vec4(0.0), flame = vec4(0.0);
  if (!isInFront(at, cell, art)) flame = u_modern > 0.5 ? modernFire(at, size, v_at, v_box) : pixelFire(at, size);
  o_color = (flame + bed * (1.0 - flame.a)) * u_strength;
}
`;

export { FIRE_FRAG };
