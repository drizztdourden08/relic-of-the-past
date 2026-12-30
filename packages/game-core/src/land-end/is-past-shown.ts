/* @layer bridge-wasm @kind logic */
import type { LandEndFrame } from './land-end.type';

const isPastShown = ({ drawnBox: [left, top, right, bottom], size }: Pick<LandEndFrame, 'drawnBox' | 'size'>): boolean =>
  left > 0 || top > 0 || right < size.width || bottom < size.height;

export { isPastShown };
