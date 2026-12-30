/* @layer bridge-wasm @kind logic */
import { farFrom } from './far-from';
import { CORNER_PX, ROOM_SIDE } from './room-scene.constants';
import type { CornerLook, RoomLevels } from './room-scene.type';

const cornerLooks = ({ tiles, isStanding, isRoof, ledges }: RoomLevels): ((at: number) => CornerLook | null) => {
  if (ledges.length === 0) return () => null;
  const lows = new Set(ledges.map(({ low }) => low));
  const isLow = (cell: number): boolean => typeof tiles[cell] === 'number' && lows.has(Number(tiles[cell])) && isStanding[cell] !== 1 && isRoof[cell] !== 1;
  const toLedge = farFrom(ledges.map(({ cell }) => cell)), toFloor = farFrom(tiles.flatMap((_, cell) => (isLow(cell) ? [cell] : [])));
  return (at) => {
    const near = toLedge[at] ?? Infinity, away = toFloor[at] ?? Infinity;
    if (near >= CORNER_PX || !Number.isFinite(away)) return null;
    const across = (toFloor[at - 1] ?? away) - (toFloor[at + 1] ?? away), down = (toFloor[at - ROOM_SIDE] ?? away) - (toFloor[at + ROOM_SIDE] ?? away), long = Math.hypot(across, down);
    const share = 1 - near / CORNER_PX;
    return long < 0.01 ? null : { across: across / long, down: down / long, away, share: share * share * (3 - 2 * share) };
  };
};

export { cornerLooks };
