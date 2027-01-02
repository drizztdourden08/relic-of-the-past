/* @layer bridge-wasm @kind logic */
import { readAreaPixels } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import type { FreshTiles, LivePlace } from './live-scene.type';

const freshTiles = (place: LivePlace, tiles: AreaTiles, changed: readonly number[]): FreshTiles =>
  ({ place, words: tiles.words.slice(), pixels: readAreaPixels(tiles), changed });

export { freshTiles };
