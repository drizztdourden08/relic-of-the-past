/* @layer bridge-wasm @kind logic */
import { LONGEST_GAP, ROOM_TILES, SHORT_GAP } from './room-scene.constants';
import type { Ledge, RoomLevels } from './room-scene.type';

const BESIDE = [1, -1, ROOM_TILES, -ROOM_TILES];

const ledgeRims = (ledges: readonly Ledge[], { tiles, isStanding, isWall, isRoof }: RoomLevels): Map<number, number> => {
  const rims = new Map<number, number>(), isFace = new Set(ledges.map(({ cell }) => cell));
  const floorOf = (cell: number): number | null => {
    const level = tiles[cell];
    return typeof level === 'number' && isStanding[cell] !== 1 && isRoof[cell] !== 1 ? level : null;
  };
  const isAlong = ({ cell, high }: Ledge): boolean => {
    const beside = BESIDE.flatMap((step) => floorOf(cell + step) ?? []);
    return beside.length > 0 && beside.every((level) => level === high);
  };
  const first = ledges.filter(isAlong);
  for (const { cell, high } of first) rims.set(cell, high);
  const isBacked = (cell: number, high: number): boolean => BESIDE.some((step) => rims.get(cell + step) === high && floorOf(cell + step * 2) === high);
  const closeGap = (from: number, step: number, high: number): void => {
    const gap: number[] = [];
    let at = from + step;
    while (isFace.has(at) && !rims.has(at) && gap.length <= LONGEST_GAP) {
      gap.push(at);
      at += step;
    }
    if (gap.length <= LONGEST_GAP && (gap.length <= SHORT_GAP || gap.every((cell) => isBacked(cell, high))) && (rims.has(at) || (isWall[at] === 1 && !isFace.has(at)))) for (const cell of gap) rims.set(cell, high);
  };
  for (const { cell, high } of first) {
    if (floorOf(cell + 1) === high || floorOf(cell - 1) === high) for (const step of [ROOM_TILES, -ROOM_TILES]) closeGap(cell, step, high);
    if (floorOf(cell + ROOM_TILES) === high || floorOf(cell - ROOM_TILES) === high) for (const step of [1, -1]) closeGap(cell, step, high);
  }
  return rims;
};

export { ledgeRims };
