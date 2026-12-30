/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { settingOfValues } from '../setting-pattern';
import { digTiles } from './dig-tiles';
import { EVERY_PART, FLUTE_BLOCK } from './flute-block.constants';
import { fluteDigSpotStreamOf } from './flute-dig-spot-stream-of';
import type { RandomizerOptionsSnapshot } from '../options.type';

const fluteDigSpotOfSeed = (seed: string, values: RandomizerOptionsSnapshot['values']): number | undefined => {
  const { spot, parts } = settingOfValues(FLUTE_BLOCK, values).common;
  if (!spot) return undefined;
  const tiles = digTiles(parts.length === 0 ? EVERY_PART : parts);
  return tiles[createRng(fluteDigSpotStreamOf(seed)).int(tiles.length)];
};

export { fluteDigSpotOfSeed };
