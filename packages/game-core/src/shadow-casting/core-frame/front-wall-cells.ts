/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { CELLS, FEWEST_FRONT, FRONT_BIT, ROOM_FLOORS, SOLID_WALL, TILE_NUMBER } from './core-frame.constants';

const isMarkedFront = (word: number): boolean => (word & FRONT_BIT) !== 0;

const frontWallCells = ({ words, attributes }: AreaTiles): readonly number[] => {
  const near = words.subarray(0, CELLS.length), front = words.subarray(CELLS.length, CELLS.length * ROOM_FLOORS);
  const found = CELLS.filter((cell) => {
    const word = front[cell] ?? 0;
    return isMarkedFront(word) && !isMarkedFront(near[cell] ?? 0) && attributes[word & TILE_NUMBER] === SOLID_WALL;
  });
  return found.length < FEWEST_FRONT ? [] : found;
};

export { frontWallCells };
