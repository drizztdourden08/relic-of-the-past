/* @layer bridge-wasm @kind logic */
import type { SeedGoal } from '@rotp/randomizer';

const seedGoalState: { goal: SeedGoal | undefined } = { goal: undefined };

const seedGoalInPlay = (): SeedGoal | undefined => seedGoalState.goal;

export { seedGoalInPlay, seedGoalState };
