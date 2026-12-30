/* @layer bridge-wasm @kind logic */
import type { LightKind } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { SceneLamp } from '../height-scene';
import { roomGroups } from './room-groups';
import { FLAMES, ROOM_TILES, TILE_NUMBER } from './room-scene.constants';

const middleOf = (values: readonly number[]): number => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length);

const flameLamps = (words: Uint16Array, kinds: readonly LightKind[]): SceneLamp[] => {
  const numberAt = (cell: number): number => (words[cell] ?? 0) & TILE_NUMBER;
  return [...FLAMES].flatMap(([flame, id]) => {
    const kind = kinds.find((known) => known.id === id);
    if (!kind) return [];
    const { color, strength, reach, height, isFire } = kind;
    return roomGroups((cell) => numberAt(cell) === flame).map((group): SceneLamp => ({
      color, strength, height, isFire, radius: reach,
      x: (middleOf(group.map((cell) => cell % ROOM_TILES)) + 0.5) * TILE_PX,
      y: (middleOf(group.map((cell) => Math.floor(cell / ROOM_TILES))) + 0.5) * TILE_PX,
    }));
  });
};

export { flameLamps };
