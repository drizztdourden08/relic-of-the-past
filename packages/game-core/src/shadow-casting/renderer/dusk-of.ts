/* @layer bridge-wasm @kind logic */
import type { ShadowMood } from '../../shadow-casting-types';
import { colorOf } from './color-of';
import { DARKEST_NIGHT, FULL_DAY } from './renderer.constants';

const greyOf = ([red, green, blue]: readonly [number, number, number]): number => red * 0.3 + green * 0.55 + blue * 0.15;

const duskOf = ({ sun, colors }: ShadowMood): number => {
  const light = greyOf(colorOf(sun.color, sun.strength)) + greyOf(colorOf(colors.shade, colors.shadeStrength));
  return Math.min(1, Math.max(0, (FULL_DAY - light) / (FULL_DAY - DARKEST_NIGHT)));
};

export { duskOf };
