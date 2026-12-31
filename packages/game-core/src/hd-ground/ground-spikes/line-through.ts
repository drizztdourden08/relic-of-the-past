/* @layer bridge-wasm @kind logic */
import { ATTRIBUTE_MASK, FLOOR_ATTRIBUTE, LINE_TILES } from './ground-spikes.constants';
import type { FloorLayer } from './ground-spikes.type';

const lineThrough = (cell: number, { words, attributes, cols }: FloorLayer, isSpike: (cell: number) => boolean): number | null => {
  const beside = (step: number): number => {
    let at = cell;
    while (isSpike(at)) at += step;
    return words[at] ?? 0;
  };
  for (const step of [LINE_TILES, cols * LINE_TILES]) {
    const word = beside(step);
    if (word === beside(-step) && (attributes[word & ATTRIBUTE_MASK] ?? 0) === FLOOR_ATTRIBUTE) return word;
  }
  return null;
};

export { lineThrough };
