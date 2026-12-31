/* @layer bridge-wasm @kind logic */
import type { Rect } from '../../shadow-casting/joined-land';
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { ATLAS_SIDE, TILES_ACROSS } from '../water-ground';
import { LAND_WORD, SECOND_PICTURE, TILE_NUMBER } from './joined-water.constants';
import type { JoinedTiles, WaterArea } from './joined-water.type';

const cornerOf = (number: number): number => Math.floor(number / TILES_ACROSS) * TILE_PX * ATLAS_SIDE + (number % TILES_ACROSS) * TILE_PX;

const isSamePicture = (one: Uint8Array, at: number, other: Uint8Array, from: number): boolean => {
  for (let row = 0; row < TILE_PX; row += 1) for (let col = 0; col < TILE_PX; col += 1) if (one[at + row * ATLAS_SIDE + col] !== other[from + row * ATLAS_SIDE + col]) return false;
  return true;
};

const joinedTiles = (areas: readonly WaterArea[], { left, top, right, bottom }: Rect): JoinedTiles => {
  const cols = (right - left) / TILE_PX, rows = (bottom - top) / TILE_PX, words = new Uint16Array(cols * rows).fill(LAND_WORD), atlas = new Uint8Array(ATLAS_SIDE * ATLAS_SIDE), taken = new Set<number>();
  const numberIn = ({ atlas: own }: WaterArea, number: number): number => {
    const from = cornerOf(number), places = [number, number + SECOND_PICTURE], known = places.find((place) => taken.has(place) && isSamePicture(atlas, cornerOf(place), own, from));
    if (known !== undefined) return known;
    const free = places.find((place) => !taken.has(place));
    if (free === undefined) return number;
    taken.add(free);
    for (let row = 0; row < TILE_PX; row += 1) atlas.set(own.subarray(from + row * ATLAS_SIDE, from + row * ATLAS_SIDE + TILE_PX), cornerOf(free) + row * ATLAS_SIDE);
    return free;
  };
  for (const area of areas) {
    const across = (area.home[0] - left) / TILE_PX, down = (area.home[1] - top) / TILE_PX, numbers = new Map<number, number>();
    for (let row = Math.max(0, -down); row < Math.min(area.rows, rows - down); row += 1) {
      for (let col = Math.max(0, -across); col < Math.min(area.cols, cols - across); col += 1) {
        const word = area.words[row * area.cols + col] ?? 0, number = word & (SECOND_PICTURE - 1), own = numbers.get(number) ?? numberIn(area, number);
        numbers.set(number, own);
        words[(row + down) * cols + col + across] = (word & ~TILE_NUMBER) | own;
      }
    }
  }
  return { words, atlas };
};

export { joinedTiles };
