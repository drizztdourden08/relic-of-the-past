/* @layer bridge-wasm @kind logic */
import { colorOf } from '../renderer/color-of';
import { FLAME_HUES, HUE_STEP } from './flame-sway.constants';

const isFlameColor = (color: string): boolean => {
  const [red, green, blue] = colorOf(color, 1), least = Math.min(green, blue);
  if (red <= green || red - least < FLAME_HUES.least) return false;
  const hue = (HUE_STEP * (green - blue)) / (red - least);
  return hue >= FLAME_HUES.from && hue <= FLAME_HUES.to;
};

export { isFlameColor };
