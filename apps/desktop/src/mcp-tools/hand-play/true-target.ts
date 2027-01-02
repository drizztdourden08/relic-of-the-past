/* @layer renderer-app @kind logic */
import { movedWayOf } from '@rotp/navigation';
import type { HandExit, HandExitTarget } from '@rotp/navigation';
import { doorMovesNow } from './door-moves-now';
import type { LiveScreen } from './hand-play.type';

const trueTarget = ({ report: { indoors, index } }: LiveScreen, exit: HandExit): HandExitTarget | null =>
  exit.target ?? movedWayOf(exit, { indoors, index }, doorMovesNow())?.target ?? null;

export { trueTarget };
