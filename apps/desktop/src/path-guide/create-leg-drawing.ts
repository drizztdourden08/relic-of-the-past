/* @layer renderer-lib @kind logic */
import { buildRibbonMesh } from '@rotp/game-core';
import type { RibbonPoint } from '@rotp/game-core';
import { beyondShape } from './beyond-shape';
import { legShape } from './leg-shape';
import { leaveWays } from './leave-ways';
import { moveWays } from './move-ways';
import { DARK_LIGHT, GROW_START, STRAY_PX, STRAY_SECONDS } from './path-guide.constants';
import type { DrawnWay, LegDrawing, LegShape } from './path-guide.type';

const drawnFrom = (feet: RibbonPoint, { points, whirls }: LegShape): DrawnWay => {
  const mesh = buildRibbonMesh(points, whirls);
  const from = mesh.along(feet);
  return { mesh, from, grown: from + GROW_START, fade: 1, isLeaving: false };
};

const createLegDrawing = (): LegDrawing => {
  let ways: DrawnWay[] = [];
  let feet: RibbonPoint = { x: 0, y: 0 };
  let strayed = 0;
  let light = 1;
  return {
    show: (leg, origin, stopsAtHidden) => {
      ways = leaveWays(ways);
      const shape = legShape(leg, origin, stopsAtHidden);
      if (!shape) return false;
      const beyond = beyondShape(leg, origin);
      light = leg.isDark ? DARK_LIGHT : 1;
      ways = [...ways, drawnFrom(feet, shape), ...(beyond ? [drawnFrom(shape.points.at(-1) ?? feet, beyond)] : [])];
      return true;
    },
    leave: () => {
      ways = leaveWays(ways);
      strayed = 0;
    },
    move: (next, seconds) => {
      feet = next;
      ways = moveWays(ways, feet, seconds);
      const way = ways.find(({ isLeaving }) => !isLeaving);
      strayed = way && way.mesh.beside(feet) > STRAY_PX ? strayed + seconds : 0;
      const isLost = strayed > STRAY_SECONDS;
      if (isLost) strayed = 0;
      return isLost;
    },
    shown: () => ({ ways, light }),
    isShown: () => ways.some(({ isLeaving }) => !isLeaving),
  };
};

export { createLegDrawing };
