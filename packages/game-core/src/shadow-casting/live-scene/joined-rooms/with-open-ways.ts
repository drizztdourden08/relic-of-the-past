/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../area-tiles';
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';
import type { LightScene } from '../../height-scene';
import { PLAN_CHANNELS } from '../../height-scene';
import { LINTEL_PX, OVER_LINTEL_PX } from './joined-rooms.constants';
import type { RoomWay } from './joined-rooms.type';

const HALF_TILE = TILE_PX / 2;

const withOpenWays = (scene: LightScene, ways: readonly RoomWay[]): LightScene => {
  if (ways.length === 0) return scene;
  const plan = scene.plan.slice(), rowOf = (cell: number): number => Math.floor(cell / SCREEN_TILES) * TILE_PX, columnOf = (cell: number): number => (cell % SCREEN_TILES) * TILE_PX;
  const placeOf = (column: number, row: number): number => (row * scene.width + column) * PLAN_CHANNELS;
  const open = (at: number, floor: number): void => {
    const top = plan[at] ?? 0;
    if (top <= floor) return;
    plan[at] = floor;
    if (top > floor + LINTEL_PX) plan.set([floor + LINTEL_PX, top + OVER_LINTEL_PX], at + 1);
  };
  for (const { cells, before } of ways) {
    const floor = Math.min(...before.map((cell) => scene.plan[placeOf(columnOf(cell) + HALF_TILE, rowOf(cell) + HALF_TILE)] ?? 0));
    for (const cell of cells) for (let row = 0; row < TILE_PX; row += 1) for (let column = 0; column < TILE_PX; column += 1) open(placeOf(columnOf(cell) + column, rowOf(cell) + row), floor);
  }
  return { ...scene, plan };
};

export { withOpenWays };
