/* @layer bridge-wasm @kind logic */
import { TILE_PX, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FEWEST_FRONT, FRONT_BIT, ROOM_FLOORS, SCREEN_TILES, SOLID_WALL, TILE_NUMBER, WALL_GONE } from './core-frame.constants';

const CELLS = SCREEN_TILES * SCREEN_TILES;

const frontWalls = (tiles: AreaTiles, shift: number): Uint16Array => {
  const { words, attributes } = tiles, tileOf = tileReader(tiles), cellsMoved = Math.round(shift / TILE_PX);
  const frontAt = (cell: number): number => {
    const col = (cell % SCREEN_TILES + cellsMoved + SCREEN_TILES) % SCREEN_TILES;
    return words[CELLS + cell - (cell % SCREEN_TILES) + col] ?? 0;
  };
  const isWall = (cell: number): boolean => {
    const word = words[CELLS + cell] ?? 0;
    return (word & FRONT_BIT) !== 0 && ((words[cell] ?? 0) & FRONT_BIT) === 0 && attributes[word & TILE_NUMBER] === SOLID_WALL;
  };
  let walls = 0;
  for (let cell = 0; cell < CELLS; cell += 1) if (isWall(cell)) walls += 1;
  if (walls < FEWEST_FRONT || shift === WALL_GONE) return words;
  const isDrawn = (word: number): boolean => tileOf(word).pixels.some((pixel) => pixel !== 0);
  const arranged = new Uint16Array(CELLS * ROOM_FLOORS);
  for (let cell = 0; cell < CELLS; cell += 1) {
    const near = words[cell] ?? 0, front = frontAt(cell);
    const isInFront = isDrawn(front) && ((front & FRONT_BIT) !== 0 || (near & FRONT_BIT) === 0);
    arranged[cell] = isInFront ? front : near;
    arranged[CELLS + cell] = isInFront ? near : front;
  }
  return arranged;
};

export { frontWalls };
