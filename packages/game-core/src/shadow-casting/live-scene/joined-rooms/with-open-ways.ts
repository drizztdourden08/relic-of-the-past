/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../area-tiles';
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';
import type { LightScene } from '../../height-scene';
import { PLAN_CHANNELS } from '../../height-scene';
import { LINTEL_PX, OVER_LINTEL_PX, SHOWN_MARK } from './joined-rooms.constants';
import type { RoomWay } from './joined-rooms.type';

const isHole = (across: number): boolean => across >= 2 && across <= 4;

const withOpenWays = (scene: LightScene, ways: readonly RoomWay[]): LightScene => {
  if (!ways.length) return scene;
  const plan = scene.plan.slice(), marks = scene.marks.slice(), surface = scene.surface.slice();
  const pixel = (cell: number, x: number, y: number): number =>
    ((Math.floor(cell / SCREEN_TILES) * TILE_PX + y) * scene.width + (cell % SCREEN_TILES) * TILE_PX + x) * PLAN_CHANNELS;
  const showFloor = (at: number, floor: number, mark: number): void => {
    surface[at] = surface[at + 2] = surface[at + 3] = 0;
    surface[at + 1] = floor;
    if ((marks[at + 3] ?? 0) <= SHOWN_MARK) marks[at + 3] = mark;
  };
  const paintCell = (cell: number, floor: number, { vertical, behind, shutterCells }: RoomWay): void => {
    const barred = shutterCells.includes(cell), isBehind = behind.includes(cell);
    const opening = barred ? { sill: 3, lintel: 12, mark: 32 } : { sill: 0, lintel: LINTEL_PX, mark: 64 };
    for (let y = 0; y < TILE_PX; y++) for (let x = 0; x < TILE_PX; x++) {
      const at = pixel(cell, x, y);
      const top = Math.max(floor + LINTEL_PX + OVER_LINTEL_PX, plan[at] ?? 0);
      if (barred && !isHole(vertical ? x : y)) {
        plan[at] = top;
        continue;
      }
      plan[at] = floor + opening.sill;
      plan[at + 1] = floor + opening.lintel;
      plan[at + 2] = top;
      if (!isBehind) showFloor(at, floor, opening.mark);
    }
  };
  for (const way of ways) {
    const floor = Math.min(...way.before.map(cell => scene.plan[pixel(cell, 4, 4)] ?? 0));
    for (const cell of way.cells) paintCell(cell, floor, way);
  }
  return { ...scene, plan, marks, surface };
};

export { withOpenWays };
