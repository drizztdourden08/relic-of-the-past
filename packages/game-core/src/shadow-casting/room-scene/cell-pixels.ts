/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const cellPixels = (cell: number): number[] => {
  const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
  return Array.from({ length: TILE_PX * TILE_PX }, (_, pixel) => start + Math.floor(pixel / TILE_PX) * ROOM_SIDE + (pixel % TILE_PX));
};

export { cellPixels };
