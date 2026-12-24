/* @layer renderer-app @kind logic */
import type { GridPos, Point } from '@rotp/game-core';
import { pathCorners, screenField, standNear, tilePixel, worldTile } from '@rotp/navigation';
import type { SpotTest, StandField } from '@rotp/navigation';
import { TILE_PX, WALK_FRAME_BASE, WALK_FRAMES_PER_TILE } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import { walkAim } from './walk-aim';
import type { WalkPlan, WalkRoute } from './walk-plan.type';

const routeOf = (live: LiveScreen, canStand: SpotTest, from: Point, point: Point): WalkRoute | null => {
  const field = screenField(live.ground, canStand, from);
  const aim = standNear(field, live.ground, point);
  return aim ? { field, aim } : null;
};

const routeBy = (live: LiveScreen, from: Point, point: Point): WalkRoute | null => {
  const firm = routeOf(live, live.probe.firm, from, point);
  if (firm?.aim.distance === 0) return firm;
  const soft = routeOf(live, live.probe.soft, from, point);
  if (!firm || !soft) return firm ?? soft;
  return soft.aim.distance < firm.aim.distance ? soft : firm;
};

const isSpanOpen = ({ reaches }: StandField, goal: GridPos, far: GridPos): boolean =>
  reaches(far) && reaches({ row: far.row, col: goal.col }) && reaches({ row: goal.row, col: far.col });

const walkPlan = (live: LiveScreen, from: Point, point: Point): WalkPlan | null => {
  const { origin, span } = live.ground;
  const route = routeBy(live, from, point);
  if (!route) return null;
  const { field, aim } = route;
  const goal = worldTile(origin, point, span);
  const far = worldTile(origin, { x: point.x + TILE_PX - 1, y: point.y + TILE_PX - 1 }, span);
  const rowGap = goal.row - aim.tile.row;
  const colGap = goal.col - aim.tile.col;
  const path = field.pathTo(aim.tile);
  const corners = [...path.slice(0, 1), ...pathCorners(path)].map((tile) => tilePixel(origin, tile));
  const isExact = aim.distance > 0 && rowGap === 0 && colGap === 0 && isSpanOpen(field, goal, far);
  return {
    points: isExact ? [...corners, point] : corners,
    aim: walkAim(live, aim, [0, 1].includes(rowGap) && [0, 1].includes(colGap)),
    limit: WALK_FRAME_BASE + WALK_FRAMES_PER_TILE * path.length,
  };
};

export { walkPlan };
