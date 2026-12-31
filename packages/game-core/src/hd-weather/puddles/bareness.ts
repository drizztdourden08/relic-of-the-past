/* @layer bridge-wasm @kind logic */
import type { ColoredStanding } from '../woods/woods.type';
import { BARE_AROUND, BARE_RANGE, COLOR_CHANNELS } from './puddles.constants';

const bareAt = (colors: Uint8ClampedArray, pixel: number): number => {
  const at = pixel * COLOR_CHANNELS, red = colors[at] ?? 0, green = colors[at + 1] ?? 0, blue = colors[at + 2] ?? 0;
  const grown = (green - Math.max(red, blue)) / Math.max(red, green, blue, BARE_RANGE.darkest * 255);
  const share = Math.min(1, Math.max(0, (grown - BARE_RANGE.from) / (BARE_RANGE.to - BARE_RANGE.from)));
  return 1 - share * share * (3 - 2 * share);
};

const bareness = ({ colors, width, height }: ColoredStanding, x: number, y: number): number => {
  let sum = 0;
  for (const [right, down] of BARE_AROUND) {
    const col = Math.min(width - 1, Math.max(0, x + right)), row = Math.min(height - 1, Math.max(0, y + down));
    sum += bareAt(colors, row * width + col);
  }
  return sum / BARE_AROUND.length;
};

export { bareness };
