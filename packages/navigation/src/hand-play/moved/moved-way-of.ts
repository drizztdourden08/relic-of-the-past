/* @layer bridge-wasm @kind logic */
import { usesCachedEntrance } from '../../simulator/screen-resolve/uses-cached-entrance';
import type { HandExit } from '../hand-play.type';
import { doorExitId } from './door-exit-id';
import { insideTarget } from './inside-target';
import type { DoorMove, ExitGround, MovedWay } from './moved-exit.type';
import { outsideTarget } from './outside-target';

const movedWayOf = ({ id }: HandExit, { indoors, index }: ExitGround, moves: readonly DoorMove[]): MovedWay | null => {
  if (!indoors) {
    const move = moves.find(({ door }) => door.area === index && doorExitId(door) === id);
    return move ? { move, target: insideTarget(move.leadsTo) } : null;
  }
  if (usesCachedEntrance(index)) return null;
  const move = moves.find(({ leadsTo }) => leadsTo.room === index && doorExitId(leadsTo) === id);
  return move ? { move, target: outsideTarget(move.door) } : null;
};

export { movedWayOf };
