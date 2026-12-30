/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../area-tiles';
import { BLACK_PICTURE, FLOOR_NATURES, INSIDE_SHARE, ROOM_TILES } from './room-scene.constants';
import type { ShownTiles } from './room-scene.type';

const floorCells = ({ attributes }: AreaTiles, { words, pictures }: ShownTiles): Uint8Array => {
  const isLevel = Array.from(words, (word, cell) => pictures[cell] !== BLACK_PICTURE && FLOOR_NATURES.has(attributes[word % attributes.length] ?? 0));
  const isInside = (cell: number): boolean => [-1, 1, -ROOM_TILES, ROOM_TILES].every((step) => isLevel[cell + step] === true);
  const places = new Map<string, { all: number; inside: number }>();
  for (const [cell, picture] of pictures.entries()) {
    if (!isLevel[cell]) continue;
    const { all, inside } = places.get(picture) ?? { all: 0, inside: 0 };
    places.set(picture, { all: all + 1, inside: inside + Number(isInside(cell)) });
  }
  const isFloor = (picture: string): boolean => {
    const { all, inside } = places.get(picture) ?? { all: 1, inside: 0 };
    return inside > 0 && inside >= all * INSIDE_SHARE;
  };
  return Uint8Array.from(isLevel, (level, cell) => (level && isFloor(pictures[cell] ?? '') ? 1 : 0));
};

export { floorCells };
