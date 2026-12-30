/* @layer bridge-wasm @kind logic */
import type { LightColor } from '../renderer/renderer.type';

const mixedColor = (one: LightColor, other: LightColor, share: number): LightColor =>
  [one[0] * (1 - share) + other[0] * share, one[1] * (1 - share) + other[1] * share, one[2] * (1 - share) + other[2] * share];

export { mixedColor };
