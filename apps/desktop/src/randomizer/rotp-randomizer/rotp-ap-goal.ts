/* @layer renderer-app @kind logic */
import { GOAL_CHECK, GOAL_REACHED, detectionOf } from '@rotp/randomizer';
import type { PollEntry } from '@drizztdourden08/brock-randomizer/session';
import { seedGoalInPlay } from '@app/game/seed-goal';
import { probeOfDetection } from './probe-of-detection';

const rotpApGoal = (): PollEntry => {
  const goal = seedGoalInPlay() === undefined ? GOAL_CHECK : GOAL_REACHED;
  const detection = detectionOf(goal);
  return detection === null ? { key: goal, checkId: goal } : { key: goal, checkId: goal, probe: probeOfDetection(detection) };
};

export { rotpApGoal };
