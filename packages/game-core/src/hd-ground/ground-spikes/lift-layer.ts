/* @layer bridge-wasm @kind logic */
import { floorAround } from './floor-around';
import { OPEN_WORD, SLIDING_STEP } from './ground-spikes.constants';
import type { FloorLayer, LiftedSpikes } from './ground-spikes.type';
import { lineThrough } from './line-through';
import { patternFinder } from './pattern-finder';
import { spikeFields } from './spike-fields';
import { spikeInk } from './spike-ink';
import { spotOf } from './spot-of';

const liftLayer = (own: Uint16Array, { attributes, cols }: Omit<FloorLayer, 'words'>, { inks, isOnSliding }: LiftedSpikes): void => {
  const layer = { words: own.slice(), attributes, cols }, patternsIn = patternFinder(layer);
  const inkAt = (cell: number): number => spikeInk(layer.words[cell] ?? 0, attributes), isSpike = (cell: number): boolean => inkAt(cell) > 0;
  const lift = (cell: number, step: number, word: number): void => {
    inks[cell] = inkAt(cell) + step;
    own[cell] = word;
  };
  for (const field of spikeFields(isSpike, { cells: own.length, cols })) {
    if (field.every(isOnSliding)) {
      for (const cell of field) lift(cell, SLIDING_STEP, OPEN_WORD);
      continue;
    }
    const floor = floorAround(field, cols, patternsIn);
    if (floor) for (const cell of field) lift(cell, 0, lineThrough(cell, layer, isSpike) ?? floor.words[spotOf(cell, cols)] ?? OPEN_WORD);
  }
};

export { liftLayer };
