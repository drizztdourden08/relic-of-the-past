/* @layer bridge-wasm @kind logic */
import { furnitureShadeOf } from '@rotp/game-data/light-data';
import { TILE_PX, tileReader } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { floorCells } from './floor-cells';
import { floorPicture } from './floor-picture';
import { BARE_WALLS, LEFT_PIXEL, ROOM_TILES } from './room-scene.constants';
import type { RoomFloor, ShownTiles, TilePixel } from './room-scene.type';
import { screenColor } from './screen-color';

const floorUnder = (tiles: AreaTiles, shown: ShownTiles, isStanding: Uint8Array): TilePixel[] => {
  const { pictures, words } = shown, tileOf = tileReader(tiles);
  const colorsOf = (cell: number): string[] => pictures[cell]?.split(',') ?? [];
  const floor: RoomFloor = { pictures, isFloor: floorCells(tiles, shown), colorsOf };
  const pixelsOf = (cell: number, rows: readonly number[]): TilePixel[] => {
    const colors = floorPicture(floor, cell)?.split(',') ?? [];
    return colors.flatMap((color, at) => {
      const x = at % TILE_PX, y = Math.floor(at / TILE_PX);
      if ((((rows[y] ?? 0) << x) & LEFT_PIXEL) === 0) return [];
      return [{ x: (cell % ROOM_TILES) * TILE_PX + x, y: Math.floor(cell / ROOM_TILES) * TILE_PX + y, color: screenColor(Number(color)) }];
    });
  };
  const { attributes } = tiles;
  const isAtWall = (cell: number): boolean => isStanding[cell + ROOM_TILES] !== 1 && BARE_WALLS.has(attributes[(words[cell + ROOM_TILES] ?? 0) % attributes.length] ?? 0);
  return Array.from(words).flatMap((word, cell) => {
    const rows = furnitureShadeOf(tileOf(word).hash);
    return rows && !isAtWall(cell) ? pixelsOf(cell, rows) : [];
  });
};

export { floorUnder };
