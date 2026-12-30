/* @layer bridge-wasm @kind logic */
import { TILE_NUMBER_MASK } from '../../shadow-casting/area-tiles/area-tiles.constants';
import { TILE_NATURE } from './water-ground.constants';
import type { WaterGround } from './water-ground.type';

const isFalling = (nature: number | undefined): boolean => nature === TILE_NATURE.fall || nature === TILE_NATURE.jet;

const hasFalls = ({ words, natures }: Pick<WaterGround, 'words' | 'natures'>): boolean =>
  words.some((word) => isFalling(natures[word & TILE_NUMBER_MASK]));

export { hasFalls, isFalling };
