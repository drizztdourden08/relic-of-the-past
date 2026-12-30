/* @layer bridge-wasm @kind logic */
import { TILE_NATURE } from './water-ground.constants';

const isFalling = (nature: number | undefined): boolean => nature === TILE_NATURE.fall || nature === TILE_NATURE.jet;

export { isFalling };
