/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../shadow-casting/area-tiles';
import { STILL_WORDS } from './land-builder.constants';

const stillPictures = ({ vram, tileBase }: AreaTiles): Uint16Array => vram.slice(tileBase, tileBase + STILL_WORDS);

export { stillPictures };
