/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { isCliffAttribute } from '../area-tiles';
import { WIDEST_NOTCH } from './height-scene.constants';
import type { LevelCell } from './height-scene.type';

const closeNotches = ({ cols, attributes }: AreaPixels, levels: readonly LevelCell[]): LevelCell[] => {
  const out = [...levels];
  const isRock = (cell: number): boolean => typeof out[cell] === 'number' && isCliffAttribute(attributes[cell] ?? 0) && out[cell - cols] === 'cliff';
  for (let from = cols; from < out.length; from += 1) {
    if (from % cols === 0 || out[from - 1] !== 'cliff' || !isRock(from)) continue;
    let to = from;
    while ((to + 1) % cols !== 0 && isRock(to + 1)) to += 1;
    if (to - from < WIDEST_NOTCH && out[to + 1] === 'cliff') out.fill('cliff', from, to + 1);
  }
  return out;
};

export { closeNotches };
