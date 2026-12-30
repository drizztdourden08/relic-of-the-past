/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from '../height-scene';
import { cornerLooks } from './corner-looks';
import { farFrom } from './far-from';
import { meetingCells } from './meeting-cells';
import { CORNER_NORMAL, RUN_OUT_PX, ROOM_SIDE, ROOM_TILES, STANDING_HEIGHT, WALL_FOOT } from './room-scene.constants';
import type { RoomLevels } from './room-scene.type';
import { wallGround } from './wall-ground';

const keepWalls = (raised: GroundBase, plain: GroundBase, levels: RoomLevels): GroundBase => {
  const { tiles, isWall, isRoof, isStanding } = levels, isMeeting = meetingCells(levels), groundAt = wallGround(levels), lookAt = cornerLooks(levels);
  const outer = tiles.flatMap((tile, cell) => ((isWall[cell] === 1 && tile === null) || isRoof[cell] === 1 ? [cell] : [])), far = farFrom(outer);
  const kept = {
    heights: raised.heights.slice(), plan: raised.plan.slice(), normalX: raised.normalX.slice(), normalY: raised.normalY.slice(), faces: raised.faces?.slice() ?? new Float32Array(raised.heights.length),
  };
  const floorOf = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && isRoof[cell] !== 1 ? tile - (isStanding[cell] === 1 ? STANDING_HEIGHT : 0) : null;
  };
  const asWall = (at: number, ground: number): void => {
    const look = lookAt(at), share = look?.share ?? 0, height = (plain.heights[at] ?? 0) + ground;
    kept.heights[at] = height;
    kept.plan[at] = height;
    kept.normalX[at] = (plain.normalX[at] ?? 0) * (1 - share) + (look?.across ?? 0) * CORNER_NORMAL * share;
    kept.normalY[at] = (plain.normalY[at] ?? 0) * (1 - share) + (look?.down ?? 0) * CORNER_NORMAL * share;
    kept.faces[at] = (look?.away ?? 0) * share;
  };
  const asFloor = (at: number, level: number, isEdge: boolean): void => {
    const share = isEdge ? Math.min(1, (far[at] ?? 0) / RUN_OUT_PX) : 0, height = level + (plain.heights[at] ?? 0) * (1 - share);
    kept.heights[at] = height;
    kept.plan[at] = height;
    kept.normalX[at] = (plain.normalX[at] ?? 0) * (1 - share);
    kept.normalY[at] = (plain.normalY[at] ?? 0) * (1 - share);
  };
  for (const [cell, tile] of tiles.entries()) {
    const left = (cell % ROOM_TILES) * TILE_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX, floor = floorOf(cell), isEdge = isMeeting[cell] === 1;
    const isAway = (far[(top + TILE_PX / 2) * ROOM_SIDE + left + TILE_PX / 2] ?? 0) > (WALL_FOOT + 0.5) * TILE_PX;
    if (tile === 'cliff' || (isAway && !isEdge)) continue;
    for (let y = top; y < top + TILE_PX; y += 1) {
      for (let x = left; x < left + TILE_PX; x += 1) {
        const at = y * ROOM_SIDE + x;
        if (floor === null) asWall(at, groundAt(x, y));
        else asFloor(at, floor, isEdge);
      }
    }
  }
  return { ...raised, ...kept };
};

export { keepWalls };
