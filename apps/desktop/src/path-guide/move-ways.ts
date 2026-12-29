/* @layer renderer-lib @kind logic */
import type { RibbonPoint } from '@rotp/game-core';
import { FADE_SECONDS, GROW_PX_PER_SECOND, SKIP_PX } from './path-guide.constants';
import type { DrawnWay } from './path-guide.type';

const moveWay = (way: DrawnWay, feet: RibbonPoint, seconds: number): DrawnWay => {
  if (way.isLeaving) return { ...way, fade: way.fade - seconds / FADE_SECONDS };
  const along = way.mesh.along(feet);
  return {
    ...way,
    from: Math.abs(along - way.from) > SKIP_PX ? way.from : along,
    grown: Math.min(way.mesh.total + SKIP_PX, way.grown + seconds * GROW_PX_PER_SECOND),
  };
};

const moveWays = (ways: readonly DrawnWay[], feet: RibbonPoint, seconds: number): DrawnWay[] =>
  ways.map((way) => moveWay(way, feet, seconds)).filter(({ fade }) => fade > 0);

const leaveWays = (ways: readonly DrawnWay[]): DrawnWay[] => ways.map((way) => (way.isLeaving ? way : { ...way, isLeaving: true }));

export { leaveWays, moveWays };
