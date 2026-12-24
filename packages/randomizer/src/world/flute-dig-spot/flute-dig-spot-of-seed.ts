/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { digTiles } from './dig-tiles';
import { FLUTE_DIG_SPOT_KEY } from './flute-dig-spot.constants';
import { fluteDigSpotStreamOf } from './flute-dig-spot-stream-of';
import type { RandomizerOptionsSnapshot } from '../options.type';

const fluteDigSpotOfSeed = (seed: string, values: RandomizerOptionsSnapshot['values']): number | undefined => {
  if (values[FLUTE_DIG_SPOT_KEY] !== true) return undefined;
  const tiles = digTiles();
  return tiles[createRng(fluteDigSpotStreamOf(seed)).int(tiles.length)];
};

export { fluteDigSpotOfSeed };
