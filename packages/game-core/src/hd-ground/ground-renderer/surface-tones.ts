/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import type { InkPair } from '../ground-surfaces';
import { brightness } from '../ground-surfaces';
import { INK } from '../ground-kinds';
import type { FiveBitColor } from './ground-renderer.type';

const between = (from: FiveBitColor, to: FiveBitColor, share: number): FiveBitColor => {
  const part = (at: 0 | 1 | 2): number => Math.round(from[at] + (to[at] - from[at]) * share);
  return [part(0), part(1), part(2)];
};
const lighter = ([red, green, blue]: FiveBitColor, light: number, by: number): FiveBitColor => {
  const share = 1 + by / Math.max(light, 1);
  return [red * share, green * share, blue * share];
};

const surfaceTones = (palette: Uint16Array, [own, other]: InkPair): FiveBitColor[] => {
  const colorOf = (ink: number): FiveBitColor => {
    const color = palette[ink] ?? 0;
    return [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK];
  };
  const face = colorOf(own), joint = colorOf(other), light = brightness(palette[own] ?? 0), isLighter = light > brightness(palette[other] ?? 0);
  const dark = isLighter ? joint : between(face, colorOf(INK.rockLine), 0.4);
  return [
    face, isLighter ? lighter(face, light, 0.9) : between(face, joint, 0.25), between(face, dark, 0.17), between(face, dark, 0.42),
    between(face, dark, 0.8), between(face, joint, 0.4), lighter(face, light, -1),
  ];
};

export { surfaceTones };
