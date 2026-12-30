/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { roomEntryAt } from './room-entry-at';
import type { ColorAt } from './room-scene.type';
import { screenColor } from './screen-color';

const roomColorAt = (tiles: AreaTiles): ColorAt => {
  const entryAt = roomEntryAt(tiles);
  return (x, y) => screenColor(tiles.cgram[entryAt(x, y)] ?? 0);
};

export { roomColorAt };
