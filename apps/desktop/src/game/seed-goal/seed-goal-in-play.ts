/* @layer bridge-wasm @kind logic */
import type { SeedGoal } from '@rotp/randomizer';
import { seedGoalState } from './seed-goal-state';

const seedGoalInPlay = (): SeedGoal | undefined => seedGoalState.goal;

export { seedGoalInPlay };
