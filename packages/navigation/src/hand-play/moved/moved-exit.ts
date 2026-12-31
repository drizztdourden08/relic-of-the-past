/* @layer bridge-wasm @kind logic */
import type { HandExit } from '../hand-play.type';
import { UNUSED_DOOR } from './moved-exit.constants';
import type { DoorMove, ExitGround } from './moved-exit.type';
import { movedWayOf } from './moved-way-of';

const movedExit = (exit: HandExit, ground: ExitGround, moves: readonly DoorMove[]): HandExit => {
  const way = movedWayOf(exit, ground, moves);
  if (way === null) return exit;
  const { move, target } = way;
  if (move.isUnused === true) return { ...exit, target: null, label: UNUSED_DOOR, isMoved: true, neverUsed: true };
  return { ...exit, target, label: target.name ?? exit.label, isMoved: true };
};

export { movedExit };
