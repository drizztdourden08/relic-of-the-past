/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { CHANNEL_MASK, COLOR_SHIFTS } from './windows.constants';
import type { Rgb } from './windows.type';

const drawnColor = ({ entries, palette }: AreaPixels, at: number): Rgb => {
  const color = palette[entries[at] ?? 0] ?? 0, [red, green, blue] = COLOR_SHIFTS.map((shift) => ((color >> shift) & CHANNEL_MASK) / CHANNEL_MASK);
  const most = Math.max(red ?? 0, green ?? 0, blue ?? 0, 1 / CHANNEL_MASK);
  return [(red ?? 0) / most, (green ?? 0) / most, (blue ?? 0) / most];
};

export { drawnColor };
