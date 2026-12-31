/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { farFrom } from './far-from';
import { CORNER_PX, ROOM_SIDE } from './room-scene.constants';
import type { CornerLook, RoomLevels } from './room-scene.type';
import { smoothShare } from './smooth-share';
import { walkFloor } from './walk-floor';

const farAt = (field: Float32Array, at: number): number => field[at] ?? Infinity;

const fallAt = (field: Float32Array, at: number, step: number): number => {
  const here = farAt(field, at);
  return (field[at - step] ?? here) - (field[at + step] ?? here);
};

const cornerLooks = (levels: RoomLevels): ((at: number) => CornerLook | null) => {
  const { tiles, ledges } = levels, floorOf = walkFloor(levels);
  if (ledges.length === 0) return () => null;
  const cells = ledges.map(({ cell }) => cell), lows = new Set<number | null>(ledges.map(({ low }) => low));
  const toLedge = farFrom(cells), toFloor = farFrom(tiles.flatMap((_, cell) => (lows.has(floorOf(cell)) ? [cell] : [])));
  const toFace = farFrom(cells.filter((cell) => tiles[cell] === 'cliff')), toRim = farFrom(cells.filter((cell) => tiles[cell] !== 'cliff'));
  const shareAt = (at: number): number => {
    const isBelow = 0.5 + (farAt(toRim, at) - Math.min(CORNER_PX, farAt(toFace, at))) / TILE_PX;
    return smoothShare((1 - farAt(toLedge, at) / CORNER_PX) * Math.min(1, Math.max(0, isBelow)));
  };
  return (at) => {
    const away = farAt(toFloor, at);
    if (farAt(toLedge, at) >= CORNER_PX || !Number.isFinite(away)) return null;
    const across = fallAt(toFloor, at, 1), down = fallAt(toFloor, at, ROOM_SIDE), long = Math.hypot(across, down);
    return long < 0.01 ? null : { across: across / long, down: down / long, away, share: shareAt(at) };
  };
};

export { cornerLooks };
