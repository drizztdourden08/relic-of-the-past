/* @layer bridge-wasm @kind logic */
import type { GameUIState } from '@rotp/game-data';
import { GOAL_CONDITIONS } from '@rotp/randomizer';
import type { SeedGoal } from '@rotp/randomizer';
import { bitsIn } from './bits-in';
import type { GoalStep } from './goal-step.type';

const goalStepsOf = (goal: SeedGoal, { goal: progress, dungeonProgress }: Pick<GameUIState, 'dungeonProgress' | 'goal'>): GoalStep[] => {
  const held: Readonly<Record<SeedGoal['conditions'][number], readonly [number, number]>> = {
    pieces: [progress.pieces, goal.pieces],
    crystals: [bitsIn(dungeonProgress.crystals), goal.crystals],
    pendants: [bitsIn(dungeonProgress.pendants), goal.pendants],
    bosses: [progress.bosses, goal.bosses],
    pedestal: [0, 0],
    ganon: [0, 0],
  };
  return goal.conditions.map((condition) => {
    const [have, need] = held[condition];
    return { condition, have: Math.min(have, need), need, isMet: ((progress.met >> GOAL_CONDITIONS.indexOf(condition)) & 1) === 1 };
  });
};

export { goalStepsOf };
