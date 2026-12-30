/* @layer bridge-wasm @kind logic */
import type { LandEndFrame } from './land-end.type';

const isPastShown = ({ drawnBox: [left, top, right, bottom], size, shores = [] }: Pick<LandEndFrame, 'drawnBox' | 'size' | 'shores'>): boolean =>
  shores.length > 1 || left > 0 || top > 0 || right < size.width || bottom < size.height;

export { isPastShown };
