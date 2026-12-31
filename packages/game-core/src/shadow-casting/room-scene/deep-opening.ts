/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { darkPixels } from './dark-pixels';
import { floorWay } from './floor-way';
import { OPENING, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import type { ColorAt, RoomLevels, TilePixel } from './room-scene.type';

const placeOf = (pixel: number): { x: number; y: number } => ({ x: pixel % ROOM_SIDE, y: Math.floor(pixel / ROOM_SIDE) });

const stepPixels = (group: readonly number[], step: number, dark: ReadonlySet<number>): number[] => group.flatMap((cell) => {
  const start = Math.floor((cell + step) / ROOM_TILES) * TILE_PX * ROOM_SIDE + ((cell + step) % ROOM_TILES) * TILE_PX;
  return Array.from({ length: TILE_PX * TILE_PX }, (_, at) => start + Math.floor(at / TILE_PX) * ROOM_SIDE + (at % TILE_PX));
}).filter((pixel) => !dark.has(pixel));

const deepOpening = (group: readonly number[], levels: RoomLevels, colorAt: ColorAt): TilePixel[] => {
  const [across, down] = floorWay(group, levels), dark = new Set(darkPixels(group, colorAt)), steps = stepPixels(group, across + down * ROOM_TILES, dark);
  const colorOf = (pixel: number): readonly number[] => { const { x, y } = placeOf(pixel); return colorAt(x, y); };
  const mean = (channel: number): number => steps.reduce((sum, pixel) => sum + (colorOf(pixel)[channel] ?? 0), 0) / Math.max(1, steps.length);
  const ground = [mean(0), mean(1), mean(2)], along = (pixel: number): number => { const { x, y } = placeOf(pixel); return x * across + y * down; };
  const all = [...dark].map(along), deepest = Math.min(...all), reach = Math.max(1, Math.max(...all) - deepest);
  const deep = (pixel: number): TilePixel => {
    const near = ((along(pixel) - deepest) / reach) ** 2, own = colorOf(pixel);
    const part = (channel: number): number => (own[channel] ?? 0) * OPENING.deepest * (1 - near) + (ground[channel] ?? 0) * OPENING.ground * near;
    return { ...placeOf(pixel), color: [part(0), part(1), part(2)] };
  };
  const lit = (pixel: number): TilePixel => {
    const own = colorOf(pixel), gain = Math.min(OPENING.steps, Math.max(1, OPENING.brightest / Math.max(1, ...own)));
    const [red = 0, green = 0, blue = 0] = own.map((channel) => channel * gain);
    return { ...placeOf(pixel), color: [red, green, blue] };
  };
  return [...[...dark].map(deep), ...steps.map(lit)];
};

export { deepOpening };
