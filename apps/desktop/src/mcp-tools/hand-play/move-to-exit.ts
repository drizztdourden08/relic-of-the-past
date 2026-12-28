/* @layer renderer-app @kind logic */
import { exitNow } from './exit-now';
import { PLACE_STOPS } from './hand-play.constants';
import type { ExitVisit, MoveOutcome } from './hand-play.type';
import { moveToPoint } from './move-to-point';

const moveToExit = async ({ core, pad, live, quarter, exit }: ExitVisit, place: boolean): Promise<MoveOutcome | null> => {
  const goTo = (spot: ExitVisit['exit'], isPlaced: boolean): Promise<MoveOutcome> | null => (spot.standPosition
    ? moveToPoint({
      core, pad, live, point: spot.standPosition, floor: spot.standFloor ?? undefined, place: isPlaced, facing: spot.walk,
    })
    : null);
  const moved = await goTo(exit, false);
  if (!moved || !PLACE_STOPS.includes(moved.walk.reason)) return moved;
  const now = exitNow(core, exit, quarter.screenId);
  const { standPosition: was } = exit;
  const isMoved = now?.standPosition && (now.standPosition.x !== was?.x || now.standPosition.y !== was.y);
  if (now && isMoved) return goTo(now, place);
  return place ? goTo(exit, true) : moved;
};

export { moveToExit };
