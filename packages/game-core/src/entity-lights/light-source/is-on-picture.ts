/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting';
import type { LightPart } from '../light-parts';
import { SHOWN_DOTS, SPRITE_LAYER } from './light-source.constants';

const dotsOf = ({ data, width, height }: CoreLightFrame['mask'], { x, y, size }: LightPart, carrier: number): number => {
  let count = 0;
  for (let row = Math.max(0, y); row < Math.min(height, y + size); row += 1) {
    for (let col = Math.max(0, x); col < Math.min(width, x + size); col += 1) {
      const at = (row * width + col) * 2;
      if (data[at] === SPRITE_LAYER && data[at + 1] === carrier) count += 1;
    }
  }
  return count;
};

const isOnPicture = (mask: CoreLightFrame['mask'], parts: readonly LightPart[], carrier: number): boolean => {
  let count = 0;
  for (const part of parts) {
    count += dotsOf(mask, part, carrier);
    if (count >= SHOWN_DOTS) return true;
  }
  return false;
};

export { isOnPicture };
