/* @layer bridge-wasm @kind logic */
import { WALK_STEP } from '../hand-play.constants';
import type { WalkGround } from '../routes/walk-routes.type';
import type { ExitApproach } from './exits.type';

const stepBack = ({ routes }: WalkGround, approach: ExitApproach | null): ExitApproach | null => {
  if (!approach) return null;
  const { stand: { row, col, floor }, walk } = approach;
  const step = WALK_STEP[walk];
  return { ...approach, stand: routes.nodeAt(row - step.row, col - step.col, floor) ?? approach.stand };
};

export { stepBack };
