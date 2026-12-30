/* @layer bridge-wasm @kind logic */
import type { AddedLamp } from '@rotp/game-data';
import type { AreaTiles } from '../area-tiles';
import type { LampPicture } from '../height-scene';
import { layTiles } from './lay-tiles';
import { GLASS_CHANNELS } from './room-scene.constants';
import { tileColors } from './tile-colors';

const lampPictures = (tiles: AreaTiles, added: readonly AddedLamp[]): LampPicture[] => {
  const colorsOf = tileColors(tiles);
  return added.map(({ left, top, width, height, words }) => {
    const data = new Uint8Array(width * height * GLASS_CHANNELS);
    layTiles(data, width, colorsOf, { words, left: 0, top: 0 });
    return { left, top, width, height, data };
  });
};

export { lampPictures };
