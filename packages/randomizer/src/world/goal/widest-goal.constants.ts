/* @layer shared-game @kind constants */
import type { SeedGoal } from './goal.type';

const WIDEST_GOAL: SeedGoal = {
  conditions: ['ganon', 'pieces'], needs: 2, pieces: 1, crystals: 1, pendants: 1, bosses: 1, bossWorld: 'all', end: 'at-once', isCounted: false,
};

export { WIDEST_GOAL };
