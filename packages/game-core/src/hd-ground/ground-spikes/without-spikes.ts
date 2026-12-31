/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { floorAround } from './floor-around';
import { spotOf } from './floor-patterns';
import { OPEN_WORD, SLIDING_STEP } from './ground-spikes.constants';
import type { SpikeFree } from './ground-spikes.type';
import { isSliding } from './is-sliding';
import { lineThrough } from './line-through';
import { patternFinder } from './pattern-finder';
import { spikeFields } from './spike-fields';
import { spikeInk } from './spike-ink';

const withoutSpikes = (tiles: AreaTiles): SpikeFree => {
  const { cols, rows, attributes } = tiles, cells = cols * rows, inks = new Uint8Array(cells), words = tiles.words.slice();
  const isOnSliding = (cell: number): boolean => isSliding(words[cells + cell] ?? 0, attributes);
  for (const at of [1, 0]) {
    const own = words.subarray(at * cells, (at + 1) * cells), layer = { words: own.slice(), attributes, cols };
    const inkAt = (cell: number): number => spikeInk(layer.words[cell] ?? 0, attributes), isSpike = (cell: number): boolean => inkAt(cell) > 0, patternsIn = patternFinder(layer);
    for (const field of spikeFields(isSpike, { cells, cols })) {
      const slides = at === 0 && field.every(isOnSliding), floor = slides ? null : floorAround(field, cols, patternsIn);
      if (!slides && !floor) continue;
      for (const cell of field) {
        inks[cell] = inkAt(cell) + (slides ? SLIDING_STEP : 0);
        own[cell] = floor ? lineThrough(cell, layer, isSpike) ?? floor.words[spotOf(cell, cols)] ?? OPEN_WORD : OPEN_WORD;
      }
    }
  }
  return inks.some((ink) => ink > 0) ? { tiles: { ...tiles, words }, inks } : { tiles, inks: null };
};

export { withoutSpikes };
