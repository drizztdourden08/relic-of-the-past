/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { mostSeen } from './most-seen';
import { PIXEL_WAYS, ROOF_MARK, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';

const cellOf = (pixel: number): number => Math.floor(pixel / ROOM_SIDE / TILE_PX) * ROOM_TILES + Math.floor((pixel % ROOM_SIDE) / TILE_PX);

const outsidePixels = (sky: Uint8Array, isRoof: Uint8Array, pictures: readonly string[]): void => {
  const colorsOf = pictures.map((picture) => picture.split(','));
  const filler = mostSeen([...isRoof.entries()].flatMap(([cell, roof]) => (roof ? colorsOf[cell] ?? [] : [])));
  const isBeside = (cell: number): boolean =>
    [-1, 0, 1].some((down) => [-1, 0, 1].some((across) => isRoof[cell + down * ROOM_TILES + across] === 1));
  const isFiller = (pixel: number): boolean => {
    const cell = cellOf(pixel), at = (Math.floor(pixel / ROOM_SIDE) % TILE_PX) * TILE_PX + (pixel % TILE_PX);
    return colorsOf[cell]?.[at] === filler && isBeside(cell);
  };
  let edge = Array.from(sky.keys()).filter((pixel) => sky[pixel] === ROOF_MARK && PIXEL_WAYS.some((way) => sky[pixel + way] === 0));
  while (edge.length > 0) {
    const next = new Set(edge.flatMap((pixel) => PIXEL_WAYS.map((way) => pixel + way)).filter((pixel) => sky[pixel] === 0 && isFiller(pixel)));
    for (const pixel of next) sky[pixel] = ROOF_MARK;
    edge = [...next];
  }
};

export { outsidePixels };
