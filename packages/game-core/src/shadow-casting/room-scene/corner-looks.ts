/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { farFrom } from './far-from';
import { CORNER_PX, ROOM_SIDE } from './room-scene.constants';
import type { CornerLook, RoomLevels } from './room-scene.type';

const cornerLooks = ({ tiles, isStanding, isRoof, ledges }: RoomLevels): ((at: number) => CornerLook | null) => {
  if (ledges.length === 0) return () => null;
  const floorsAt = (levels: readonly number[]): Float32Array => farFrom(tiles.flatMap((level, cell) =>
    (typeof level === 'number' && levels.includes(level) && isStanding[cell] !== 1 && isRoof[cell] !== 1 ? [cell] : [])));
  const toLedge = farFrom(ledges.map(({ cell }) => cell)), toFloor = floorsAt(ledges.map(({ low }) => low));
  const cells = ledges.map(({ cell }) => cell), toFace = farFrom(cells.filter((cell) => tiles[cell] === 'cliff')), toRim = farFrom(cells.filter((cell) => tiles[cell] !== 'cliff'));
  return (at) => {
    const near = toLedge[at] ?? Infinity, away = toFloor[at] ?? Infinity;
    if (near >= CORNER_PX || !Number.isFinite(away)) return null;
    const across = (toFloor[at - 1] ?? away) - (toFloor[at + 1] ?? away), down = (toFloor[at - ROOM_SIDE] ?? away) - (toFloor[at + ROOM_SIDE] ?? away), long = Math.hypot(across, down);
    const isBelow = Math.min(1, Math.max(0, 0.5 + ((toRim[at] ?? Infinity) - Math.min(CORNER_PX, toFace[at] ?? Infinity)) / TILE_PX)), share = (1 - near / CORNER_PX) * isBelow;
    return long < 0.01 ? null : { across: across / long, down: down / long, away, share: share * share * (3 - 2 * share) };
  };
};

export { cornerLooks };
