/* @layer bridge-wasm @kind types */
import type { SeedGoal } from '@rotp/randomizer';

interface GoalStep {
  condition: SeedGoal['conditions'][number];
  have: number;
  need: number;
  isMet: boolean;
}

export type { GoalStep };
