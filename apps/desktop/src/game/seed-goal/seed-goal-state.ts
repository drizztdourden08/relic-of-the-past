/* @layer bridge-wasm @kind logic */
import type { SeedGoal } from '@rotp/randomizer';

const seedGoalState: { goal: SeedGoal | undefined } = { goal: undefined };

export { seedGoalState };
