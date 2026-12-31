/* @layer bridge-wasm @kind logic */
import { samePictures } from '../../land-builder';
import type { AreaTiles } from '../area-tiles';
import { TILE_PX } from '../area-tiles';
import type { LivePlace } from './live-scene.type';
import { sameWords } from './same-words';

const holdsGround = ({ scene, words, pictures }: LivePlace, tiles: AreaTiles): boolean =>
  sameWords(words, { words: tiles.words, stride: tiles.stride, cols: scene.width / TILE_PX, rows: scene.height / TILE_PX }) && samePictures(pictures, tiles);

export { holdsGround };
