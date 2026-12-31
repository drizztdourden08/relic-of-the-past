/* @layer bridge-wasm @kind logic */
import { EMPTY_TILE, LAMP_CIRCLE, SCREEN_TILES, TILE_PICTURE } from './core-frame.constants';

const withoutLampCircle = (words: Uint16Array): Uint16Array =>
  words.map((word, at) => (at >= SCREEN_TILES * SCREEN_TILES && LAMP_CIRCLE.has(word & TILE_PICTURE) ? EMPTY_TILE : word));

export { withoutLampCircle };
