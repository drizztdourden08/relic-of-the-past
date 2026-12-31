/* @layer bridge-wasm @kind logic */
import type { InkPair } from '../ground-surfaces';
import { brightness } from '../ground-surfaces';
import { INK } from '../ground-kinds';
import { fiveBit } from './five-bit';
import type { FiveBitColor } from './ground-renderer.type';

const lighter = ([red, green, blue]: FiveBitColor, light: number, by: number): FiveBitColor => {
  const share = 1 + by / Math.max(light, 1);
  return [red * share, green * share, blue * share];
};

const surfaceTones = (palette: Uint16Array, [own, other]: InkPair): FiveBitColor[] => {
  const colorOf = (ink: number): FiveBitColor => fiveBit.of(palette[ink] ?? 0);
  const face = colorOf(own), joint = colorOf(other), light = brightness(palette[own] ?? 0), isLighter = light > brightness(palette[other] ?? 0);
  const dark = isLighter ? joint : fiveBit.between(face, colorOf(INK.rockLine), 0.4);
  return [
    face, isLighter ? lighter(face, light, 0.9) : fiveBit.between(face, joint, 0.25), fiveBit.between(face, dark, 0.17), fiveBit.between(face, dark, 0.42),
    fiveBit.between(face, dark, 0.8), fiveBit.between(face, joint, 0.4), lighter(face, light, -1),
  ];
};

export { surfaceTones };
