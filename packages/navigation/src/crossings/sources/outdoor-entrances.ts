/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import { enrichEntrances, FALL_HOLE_ID_BASE } from '../../flood/overworld-entrances';
import { entranceTarget, noTarget } from '../resolve-target';
import { entranceRequirements } from '../availability';
import { makeCrossing } from '../make-crossing';
import type { CrossingPass } from '../crossings.type';

const outdoorEntranceCrossings = (pass: CrossingPass): ScreenCrossing[] => {
  const screenIndex = pass.scope.owScreenIndex;
  const out: ScreenCrossing[] = [];
  for (const entrance of enrichEntrances()) {
    if (entrance.area !== screenIndex) continue;
    const isHole = entrance.id >= FALL_HOLE_ID_BASE;
    const nativeId = isHole ? entrance.id - FALL_HOLE_ID_BASE : entrance.id;
    const requirements = pass.scope.flood ? entranceRequirements(pass.scope.flood, entrance.id, pass.items) : [];
    out.push(makeCrossing(pass, {
      id: isHole ? `hole:${nativeId}` : `ent:${nativeId}`,
      class: 'entrance',
      kind: isHole ? 'hole' : 'entrance',
      origin: isHole ? 'fall-hole' : 'ow-entrance',
      tile: { row: entrance.gridRow, col: entrance.gridCol },
      target: entrance.roomId !== 0 ? entranceTarget(entrance.roomId, nativeId) : noTarget(isHole ? 'pit' : 'entrance'),
      edgeSig: `e${nativeId}`,
      requirements,
    }));
  }
  return out;
};

export { outdoorEntranceCrossings };
