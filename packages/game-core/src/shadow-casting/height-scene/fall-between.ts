/* @layer bridge-wasm @kind logic */
import type { AreaPixels } from '../area-tiles';
import { FALL_ATTRIBUTE, LOWEST_FALL, WIDEST_FALL } from './height-scene.constants';

const fallBetween = ({ cols, attributes }: AreaPixels, isBank: (cell: number) => boolean): ((cell: number) => boolean) => {
  const meetsBank = (cell: number, way: 1 | -1): boolean => {
    const row = Math.floor(cell / cols);
    for (let away = 1; away <= WIDEST_FALL; away += 1) {
      const beside = cell + way * away;
      if (beside < 0 || Math.floor(beside / cols) !== row) return false;
      if (isBank(beside)) return true;
      if (attributes[beside] !== FALL_ATTRIBUTE) return false;
    }
    return false;
  };
  const isBanked = (cell: number): boolean => attributes[cell] === FALL_ATTRIBUTE && meetsBank(cell, -1) && meetsBank(cell, 1);
  const banked = Uint8Array.from(attributes, (_, cell) => (isBanked(cell) ? 1 : 0));
  return (cell) => {
    if (banked[cell] !== 1) return false;
    let first = cell, last = cell;
    while (banked[first - cols] === 1) first -= cols;
    while (banked[last + cols] === 1) last += cols;
    return last - first >= (LOWEST_FALL - 1) * cols;
  };
};

export { fallBetween };
