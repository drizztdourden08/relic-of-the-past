/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { SceneLamp } from '../height-scene';
import { roomGroups } from './room-groups';
import { FLAMES, FLAME_COLOR, ROOM_TILES, TILE_NUMBER } from './room-scene.constants';

const middleOf = (values: readonly number[]): number => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);

const flameLamps = (words: Uint16Array): SceneLamp[] => {
  const numberAt = (cell: number): number => (words[cell] ?? 0) & TILE_NUMBER;
  return [...FLAMES].flatMap(([flame, kind]) => roomGroups((cell) => numberAt(cell) === flame).map((group): SceneLamp => ({
    ...kind, color: FLAME_COLOR,
    x: (middleOf(group.map((cell) => cell % ROOM_TILES)) + 0.5) * TILE_PX,
    y: (middleOf(group.map((cell) => Math.floor(cell / ROOM_TILES))) + 0.5) * TILE_PX,
  })));
};

export { flameLamps };
