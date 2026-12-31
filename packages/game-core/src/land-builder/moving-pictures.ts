/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';
import { STILL_WORDS, TILE_WORDS_IN_ALL } from './land-builder.constants';

const movingPictures = ({ vram, tileBase }: AreaTiles): Uint16Array => vram.slice(tileBase + STILL_WORDS, tileBase + TILE_WORDS_IN_ALL);

export { movingPictures };
