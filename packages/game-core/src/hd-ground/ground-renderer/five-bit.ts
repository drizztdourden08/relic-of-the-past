/* @layer bridge-wasm @kind logic */
import { CHANNEL_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import type { FiveBitColor } from './ground-renderer.type';

const fiveBit = {
  of: (color: number): FiveBitColor => [color & CHANNEL_MASK, (color >> 5) & CHANNEL_MASK, (color >> 10) & CHANNEL_MASK],
  between: (from: FiveBitColor, to: FiveBitColor, share: number): FiveBitColor => {
    const part = (at: 0 | 1 | 2): number => Math.round(from[at] + (to[at] - from[at]) * share);
    return [part(0), part(1), part(2)];
  },
  blend: (from: FiveBitColor, to: FiveBitColor, share: number): FiveBitColor => {
    const part = (at: 0 | 1 | 2): number => from[at] + (to[at] - from[at]) * share;
    return [part(0), part(1), part(2)];
  },
};

export { fiveBit };
