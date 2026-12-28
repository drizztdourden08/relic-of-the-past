/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import { PLACE_SETTLE_FRAMES, PLACE_STARTED_CHANGE, PLACE_STOPS } from './hand-play.constants';
import type { MoveMethod, MoveOutcome, WalkOutcome } from './hand-play.type';
import type { MoveRequest } from './move-to-point.type';
import { placeOnScreen } from './place-on-screen';
import { screenMoved } from './screen-moved';
import { walkToPoint } from './walk/walk-to-point';

const methodOf = ({ reason, aim }: WalkOutcome): MoveMethod => {
  if (reason === 'arrived') return 'walked';
  return reason === 'nearest' && aim?.covers === true ? 'walked' : 'missed';
};

const moveToPoint = async ({ core, pad, live, point, floor, place, facing }: MoveRequest): Promise<MoveOutcome> => {
  const walk = await walkToPoint({ core, pad, live, point, floor });
  const walked: MoveOutcome = { method: methodOf(walk), walk, end: walk.end };
  if (!place || !PLACE_STOPS.includes(walk.reason)) return walked;
  const placeRefusal = placeOnScreen({ core, live, point, facing });
  if (placeRefusal) return { ...walked, placeRefusal };
  await pad.hold(0, PLACE_SETTLE_FRAMES);
  const end = devTeleport.playState(core).world;
  return screenMoved(core, live)
    ? { method: 'missed', walk, end, placeRefusal: PLACE_STARTED_CHANGE }
    : { method: 'placed', walk, end };
};

export { moveToPoint };
