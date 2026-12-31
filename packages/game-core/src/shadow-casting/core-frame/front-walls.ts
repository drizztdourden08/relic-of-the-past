/* @layer bridge-wasm @kind logic */
import { TILE_PX, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FEWEST_FRONT, FRONT_BIT, ROOM_FLOORS, SCREEN_TILES, SOLID_WALL, TILE_NUMBER, TILE_PICTURE, WALL_GONE } from './core-frame.constants';

const CELLS = Array.from({ length: SCREEN_TILES * SCREEN_TILES }, (_, cell) => cell);

const isMarkedFront = (word: number): boolean => (word & FRONT_BIT) !== 0;

const slidCell = (cell: number, cellsMoved: number): number => {
  const col = cell % SCREEN_TILES;
  return cell - col + ((col + cellsMoved + SCREEN_TILES) % SCREEN_TILES);
};

const drawnTiles = (tiles: AreaTiles): ((word: number) => boolean) => {
  const tileOf = tileReader(tiles), known = new Map<number, boolean>();
  return (word) => {
    const tile = word & TILE_PICTURE, seen = known.get(tile) ?? tileOf(tile).pixels.some((pixel) => pixel !== 0);
    known.set(tile, seen);
    return seen;
  };
};

const frontWalls = (tiles: AreaTiles, shift: number): Uint16Array => {
  const { words, attributes } = tiles, cellsMoved = Math.round(shift / TILE_PX);
  const near = words.subarray(0, CELLS.length), front = words.subarray(CELLS.length, CELLS.length * ROOM_FLOORS);
  const wordAt = (layer: Uint16Array, cell: number): number => layer[cell] ?? 0;
  const isWall = (cell: number): boolean => {
    const word = wordAt(front, cell);
    return isMarkedFront(word) && !isMarkedFront(wordAt(near, cell)) && attributes[word & TILE_NUMBER] === SOLID_WALL;
  };
  if (shift === WALL_GONE || CELLS.filter(isWall).length < FEWEST_FRONT) return words;
  const isDrawn = drawnTiles(tiles);
  const arranged = words.slice();
  for (const cell of CELLS) {
    const own = wordAt(near, cell), over = wordAt(front, slidCell(cell, cellsMoved));
    const isInFront = isDrawn(over) && (isMarkedFront(over) || !isMarkedFront(own));
    arranged[cell] = isInFront ? over : own;
    arranged[CELLS.length + cell] = isInFront ? own : over;
  }
  return arranged;
};

export { frontWalls };
