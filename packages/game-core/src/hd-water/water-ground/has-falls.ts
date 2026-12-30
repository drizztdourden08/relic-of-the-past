/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { isFalling } from './is-falling';
import type { WaterGround } from './water-ground.type';

const hasFalls = ({ words, natures }: Pick<WaterGround, 'words' | 'natures'>): boolean =>
  words.some((word) => isFalling(natures[word & TILE_NUMBER_MASK]));

export { hasFalls };
