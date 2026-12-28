/* @layer renderer-app @kind logic */
import { devTeleport, readWalkField, TELEPORT_CODE } from '@rotp/game-core';
import type { DevCore, Point, WalkNode } from '@rotp/game-core';
import { UNROUTED, walkGround } from '@rotp/navigation';
import { LARGE_AREA_PX, STEP_OUT_COST } from './hand-play.constants';
import type { Pad } from './hand-play.type';
import { readLiveScreen } from './read-live-screen';
import { walkToPoint } from './walk/walk-to-point';

const stepOut = async (core: DevCore, pad: Pad): Promise<Point | null> => {
  const report = devTeleport.playState(core);
  if (report.code !== TELEPORT_CODE.ok) return null;
  const field = readWalkField(core, report.areaSize.width >= LARGE_AREA_PX);
  if (!field) return null;
  const { routes } = walkGround(field);
  const isClear = ({ inDoorway, floor, row, col }: WalkNode): boolean => !inDoorway && field.cellAt(floor, row, col) === 'free';
  const [here] = field.nodes;
  if (!here || isClear(here)) return null;
  const [out] = field.nodes
    .filter((node) => routes.costOf(node) < UNROUTED && routes.costOf(node) <= STEP_OUT_COST && isClear(node))
    .sort((one, other) => routes.costOf(one) - routes.costOf(other));
  if (!out) return null;
  const { end } = await walkToPoint({ core, pad, live: readLiveScreen(core), point: out.at, floor: out.floor === 0 ? 'upper' : 'lower' });
  return end;
};

export { stepOut };
