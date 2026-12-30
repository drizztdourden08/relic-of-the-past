/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from '../height-scene';
import { meetingCells } from './meeting-cells';
import { ROOM_SIDE, ROOM_TILES, STANDING_HEIGHT, WALL_FOOT } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';
import { wallGround } from './wall-ground';

const keepWalls = (raised: GroundBase, plain: GroundBase, levels: RoomLevels): GroundBase => {
  const { tiles, isWall, isRoof, isStanding } = levels, isMeeting = meetingCells(levels), groundAt = wallGround(levels);
  const isOuter = (col: number, row: number): boolean => {
    const cell = row * ROOM_TILES + col;
    return col >= 0 && row >= 0 && col < ROOM_TILES && row < ROOM_TILES && ((isWall[cell] === 1 && tiles[cell] === null) || isRoof[cell] === 1);
  };
  const isNearOuter = (col: number, row: number): boolean => {
    for (let down = -WALL_FOOT; down <= WALL_FOOT; down += 1) for (let across = -WALL_FOOT; across <= WALL_FOOT; across += 1) if (isOuter(col + across, row + down)) return true;
    return false;
  };
  const kept = { heights: raised.heights.slice(), plan: raised.plan.slice(), normalX: raised.normalX.slice(), normalY: raised.normalY.slice() };
  const eachRow = (cell: number, run: (from: number, to: number) => void): void => {
    const start = Math.floor(cell / ROOM_TILES) * TILE_PX * ROOM_SIDE + (cell % ROOM_TILES) * TILE_PX;
    for (let row = start; row < start + TILE_PX * ROOM_SIDE; row += ROOM_SIDE) run(row, row + TILE_PX);
  };
  const flatten = (cell: number, level: number): void => eachRow(cell, (from, to) => {
    for (const field of [kept.heights, kept.plan]) field.fill(level, from, to);
    for (const field of [kept.normalX, kept.normalY]) field.fill(0, from, to);
  });
  const restore = (cell: number, level: number | null): void => eachRow(cell, (from, to) => {
    for (const name of ['normalX', 'normalY'] as const) kept[name].set(plain[name].subarray(from, to), from);
    for (let at = from; at < to; at += 1) {
      const height = (plain.heights[at] ?? 0) + (level ?? groundAt(at % ROOM_SIDE, Math.floor(at / ROOM_SIDE)));
      kept.heights[at] = height;
      kept.plan[at] = height;
    }
  });
  const floorOf = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && isRoof[cell] !== 1 ? tile - (isStanding[cell] === 1 ? STANDING_HEIGHT : 0) : null;
  };
  const runOut = (cell: number): void => eachRow(cell, (from, to) => kept.plan.set(raised.heights.subarray(from, to), from));
  for (const [cell, tile] of tiles.entries()) {
    const isNear = isNearOuter(cell % ROOM_TILES, Math.floor(cell / ROOM_TILES));
    if (isMeeting[cell] === 1 && typeof tile === 'number') flatten(cell, tile);
    else if (isNear && tile === 'cliff') runOut(cell);
    else if (isNear) restore(cell, floorOf(cell));
  }
  return { ...raised, ...kept };
};

export { keepWalls };
