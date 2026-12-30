/* @layer bridge-wasm @kind logic */
import { usesCachedEntrance } from '../../simulator/screen-resolve/uses-cached-entrance';
import type { HandExit, HandExitTarget } from '../hand-play.type';
import { doorExitId } from './door-exit-id';
import { insideTarget } from './inside-target';
import type { DoorMove, ExitGround } from './moved-exit.type';
import { outsideTarget } from './outside-target';

const targetBehind = ({ id }: HandExit, { indoors, index }: ExitGround, moves: readonly DoorMove[]): HandExitTarget | null => {
  if (!indoors) {
    const move = moves.find(({ door }) => door.area === index && doorExitId(door) === id);
    return move ? insideTarget(move.leadsTo) : null;
  }
  // The game remembers the way out of these rooms, so their exit is right already.
  if (usesCachedEntrance(index)) return null;
  const move = moves.find(({ leadsTo }) => leadsTo.room === index && doorExitId(leadsTo) === id);
  return move ? outsideTarget(move.door) : null;
};

const movedExit = (exit: HandExit, ground: ExitGround, moves: readonly DoorMove[]): HandExit => {
  const target = targetBehind(exit, ground, moves);
  return target === null ? exit : { ...exit, target, label: target.name ?? exit.label, isMoved: true };
};

export { movedExit };
