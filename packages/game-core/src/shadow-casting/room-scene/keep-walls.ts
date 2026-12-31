/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { GroundBase } from '../height-scene';
import { cellPixels } from './cell-pixels';
import { cornerLooks } from './corner-looks';
import { farFrom } from './far-from';
import { keptPixel } from './kept-pixel';
import { meetingCells } from './meeting-cells';
import { RUN_OUT_PX, ROOM_SIDE, STANDING_HEIGHT, WALL_FOOT } from './room-scene.constants';
import type { KeptPixel, RoomLevels } from './room-scene.type';
import { wallGround } from './wall-ground';

const outerFar = ({ tiles, isWall, isRoof }: RoomLevels): ((at: number) => number) => {
  const far = farFrom(tiles.flatMap((tile, cell) => ((isWall[cell] === 1 && tile === null) || isRoof[cell] === 1 ? [cell] : [])));
  return (at) => far[at] ?? 0;
};

const copyOf = (raised: GroundBase): Omit<GroundBase, 'faces'> & { faces: Float32Array } => ({
  ...raised, heights: raised.heights.slice(), plan: raised.plan.slice(), normalX: raised.normalX.slice(), normalY: raised.normalY.slice(),
  faces: raised.faces?.slice() ?? new Float32Array(raised.heights.length),
});

const keepWalls = (raised: GroundBase, plain: GroundBase, levels: RoomLevels): GroundBase => {
  const { tiles, isRoof, isStanding } = levels, isMeeting = meetingCells(levels), groundAt = wallGround(levels), lookAt = cornerLooks(levels);
  const far = outerFar(levels), kept = copyOf(raised);
  const floorOf = (cell: number): number | null => {
    const tile = tiles[cell];
    return typeof tile === 'number' && isRoof[cell] !== 1 ? tile - (isStanding[cell] === 1 ? STANDING_HEIGHT : 0) : null;
  };
  const put = (at: number, { height, normalX, normalY, faces }: KeptPixel): void => {
    kept.heights[at] = height;
    kept.plan[at] = height;
    kept.normalX[at] = normalX;
    kept.normalY[at] = normalY;
    if (faces !== null) kept.faces[at] = faces;
  };
  const putWall = (at: number): void => put(at, keptPixel.wall(plain, at, { ground: groundAt(at % ROOM_SIDE, Math.floor(at / ROOM_SIDE)), look: lookAt(at) }));
  for (const [cell, tile] of tiles.entries()) {
    const pixels = cellPixels(cell), middle = pixels[(TILE_PX / 2) * (TILE_PX + 1)] ?? 0, level = floorOf(cell), isEdge = isMeeting[cell] === 1;
    if (tile === 'cliff' || (level === null && !isEdge && far(middle) > (WALL_FOOT + 0.5) * TILE_PX)) continue;
    if (level === null) pixels.forEach(putWall);
    else for (const at of pixels) put(at, keptPixel.floor(plain, at, { level, share: isEdge ? Math.min(1, far(at) / RUN_OUT_PX) : 0 }));
  }
  return kept;
};

export { keepWalls };
