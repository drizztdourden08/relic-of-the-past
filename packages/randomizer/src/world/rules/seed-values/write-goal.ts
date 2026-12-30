/* @layer shared-game @kind logic */
import { GOAL_SUBSETS } from '../goal-rules/goal-subsets.constants';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeGoal = ({ options: { goal } }: World, table: SeedTable): void => {
  if (goal === undefined) return;
  const { conditions, needs, pieces, crystals, pendants, bosses, bossWorld, end } = goal;
  for (const subset of GOAL_SUBSETS) {
    table.set(seedKey.goalWins(subset), subset.length === needs && subset.every((condition) => conditions.includes(condition)));
  }
  table.set(seedKey.goalNumber('pieces'), pieces);
  table.set(seedKey.goalNumber('crystals'), crystals);
  table.set(seedKey.goalNumber('pendants'), pendants);
  table.set(seedKey.goalNumber('bosses'), bosses);
  table.set(seedKey.goalBossWorld, bossWorld);
  table.set(seedKey.goalAtSage, end === 'sage');
};

export { writeGoal };
