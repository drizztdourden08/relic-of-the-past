/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { FoundObject } from '../object-finding';
import type { TileBox } from './scene-patch.type';

const objectBox = ({ object, x, y }: FoundObject): TileBox => ({
  left: Math.floor(x / TILE_PX), top: Math.floor(y / TILE_PX), right: Math.ceil(x / TILE_PX) + object.cols, bottom: Math.ceil(y / TILE_PX) + object.rows,
});

export { objectBox };
