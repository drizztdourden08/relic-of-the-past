/* @layer bridge-wasm @kind logic */
import type { ScreenCrossing } from '@rotp/game-core';
import type { ExitStateQuery } from './exit-state.type';
import { DOOR_STATES } from './hand-play.constants';
import type { HandExitState } from './hand-play.type';
import { isOffDoor } from './is-off-door';
import { isShutDoor } from './is-shut-door';

const hasObstacle = ({ requirements, span }: ScreenCrossing): boolean =>
  requirements.length > 0 && (span?.freeTiles ?? 0) === 0;

const exitState = ({ crossing, door, usable, hasStand }: ExitStateQuery): HandExitState => {
  if (door && isShutDoor(crossing, door)) return DOOR_STATES[door.kind];
  if (!crossing.available || !usable) return crossing.requirements.length > 0 ? 'needs-item' : 'blocked';
  if (!hasStand || hasObstacle(crossing)) return 'blocked';
  return door && isOffDoor(crossing, door) ? 'blocked' : 'open';
};

export { exitState };
