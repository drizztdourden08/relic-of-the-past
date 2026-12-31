/* @layer bridge-wasm @kind logic */
import { COAL_FIRE_GLSL } from './coal-fire-glsl';
import { EMBER_GLSL } from './ember-glsl';
import { FIRE_COMMON_GLSL } from './fire-common-glsl';
import { FIRE_HEAT_GLSL } from './fire-heat-glsl';
import { FIRE_SPARKS_GLSL } from './fire-sparks-glsl';
import { LIT_INSIDE_GLSL } from './lit-inside-glsl';
import { MODERN_FIRE_GLSL } from './modern-fire-glsl';
import { PIXEL_FIRE_GLSL } from './pixel-fire-glsl';

const fireFrag = (isModern: boolean): string => `${FIRE_COMMON_GLSL}
const bool IS_MODERN = ${String(isModern)};
${FIRE_HEAT_GLSL}
${LIT_INSIDE_GLSL}
${EMBER_GLSL}
${FIRE_SPARKS_GLSL}
${PIXEL_FIRE_GLSL}
${MODERN_FIRE_GLSL}
${COAL_FIRE_GLSL}
void main() {
  vec2 cell = floor(v_at) + 0.5, area = IS_MODERN ? v_at : cell, at = local(area - v_root.xy);
  if (isHidden(cell)) discard;
  float size = fract(v_shape.z) * 1.0101;
  vec3 art = texture(u_picture, (cell - u_view) / u_frame).rgb;
  if (u_iris > 0.5 && topOf(art) < 0.004) discard;
  if (coverOf() == 3) { o_color = coalFire(at, cell, art, size) * u_strength; return; }
  vec4 under = litInside(area, cell, art, size) + emberAt(at, cell, art, size);
  bool burns = mayBurn(cell, art);
  vec3 heat = burns ? heatAt(heatPlace(at)) : vec3(0.0);
  vec4 sparks = burns ? sparksAt(at) : vec4(0.0);
  vec4 flame = IS_MODERN ? modernFire(at, cell, art, size, burns, heat, sparks) : pixelFire(at, cell, burns, heat, sparks);
  vec4 whole = flame + under * (1.0 - flame.a);
  o_color = (IS_MODERN ? max(whole, under) : whole) * u_strength;
}
`;

export { fireFrag };
