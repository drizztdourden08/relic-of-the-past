/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import type { LitPixels } from './windows.type';
import { CHANNEL_MASK, COLOR_SHIFTS, WARM_GROUND } from './windows.constants';



const paneColor = ({ glow, cells }: LitPixels, { entries, palette }: AreaPixels): string => {
  if (glow.color === 'warm') return WARM_GROUND;
  if (glow.color !== 'drawing') return glow.color === 'sky' ? WARM_GROUND : glow.color;
  const sums = COLOR_SHIFTS.map((shift) => cells.reduce((sum, cell) => sum + (((palette[entries[cell] ?? 0] ?? 0) >> shift) & CHANNEL_MASK), 0));
  const most = Math.max(1, ...sums);
  return `#${sums.map((sum) => Math.round((sum / most) * 255).toString(16).padStart(2, '0')).join('')}`;
};

export { paneColor };
