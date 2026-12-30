/* @layer bridge-wasm @kind logic */
import type { LightParts } from '../light-parts';
import { SHOWN_DOTS, SHOWN_LEVEL } from './light-source.constants';
import type { Body } from './light-source.type';

const brightDots = ({ picture, pitch }: LightParts, left: number, top: number, size: number): number => {
  let count = 0;
  for (let y = Math.max(0, top); y < top + size; y += 1) {
    for (let x = Math.max(0, left); x < Math.min(left + size, pitch / 4); x += 1) {
      const at = y * pitch + x * 4;
      if (Math.max(picture[at] ?? 0, picture[at + 1] ?? 0, picture[at + 2] ?? 0) >= SHOWN_LEVEL) count += 1;
    }
  }
  return count;
};

const wasShown = (frame: LightParts, { parts }: Body): boolean => {
  let count = 0;
  for (const { x, y, size } of parts) {
    count += brightDots(frame, x, y, size);
    if (count >= SHOWN_DOTS) return true;
  }
  return false;
};

export { wasShown };
