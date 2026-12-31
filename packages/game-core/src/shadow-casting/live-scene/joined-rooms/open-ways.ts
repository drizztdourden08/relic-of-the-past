/* @layer bridge-wasm @kind logic */
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';
import { WAY_KINDS } from './joined-rooms.constants';
import type { RoomWay } from './joined-rooms.type';

const LAST = SCREEN_TILES - 1;
const SIDES = [
  { at: (along: number, deep: number): number => along * SCREEN_TILES + deep },
  { at: (along: number, deep: number): number => along * SCREEN_TILES + LAST - deep },
  { at: (along: number, deep: number): number => deep * SCREEN_TILES + along },
  { at: (along: number, deep: number): number => (LAST - deep) * SCREEN_TILES + along },
] as const;

const openWays = (kinds: Uint8Array): readonly RoomWay[] => {
  const isKind = (kind = 0): boolean => kind >= WAY_KINDS.first && kind < WAY_KINDS.end && kind !== WAY_KINDS.outside;
  const isWay = (cell: number): boolean => isKind(kinds[cell]) || isKind(kinds[cell + SCREEN_TILES * SCREEN_TILES]);
  return SIDES.flatMap(({ at }) => Array.from({ length: SCREEN_TILES }, (_, along): RoomWay | null => {
    const deeps = Array.from({ length: SCREEN_TILES }, (_unused, deep) => deep), end = deeps.find((deep) => !isWay(at(along, deep))) ?? 0;
    return end > 0 ? { cells: deeps.slice(0, end).map((deep) => at(along, deep)), before: [at(along, end)] } : null;
  }).filter((way) => way !== null));
};

export { openWays };
