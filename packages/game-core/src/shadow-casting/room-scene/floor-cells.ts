/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { BLACK_PICTURE, FLOOR_NATURES, ROOM_TILES } from './room-scene.constants';
import type { ShownTiles } from './room-scene.type';

const floorCells = ({ attributes }: AreaTiles, { words, pictures }: ShownTiles): Uint8Array => {
  const isLevel = Array.from(words, (word, cell) => pictures[cell] !== BLACK_PICTURE && FLOOR_NATURES.has(attributes[word % attributes.length] ?? 0));
  const isInside = (cell: number): boolean => [0, -1, 1, -ROOM_TILES, ROOM_TILES].every((step) => isLevel[cell + step] === true);
  const inside = new Set(pictures.filter((_, cell) => isInside(cell)));
  return Uint8Array.from(isLevel, (level, cell) => (level && inside.has(pictures[cell] ?? '') ? 1 : 0));
};

export { floorCells };
