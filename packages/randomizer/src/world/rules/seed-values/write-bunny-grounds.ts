/* @layer shared-game @kind logic */
import { rabbitGroundOf } from '../../tricks/rabbit-ground-of';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeBunnyGrounds = ({ options }: World, table: SeedTable): void => {
  const { canDie, landsByBird } = rabbitGroundOf(options);
  table.set(seedKey.bunny('can-die'), canDie);
  table.set(seedKey.bunny('lands-by-bird'), landsByBird);
};

export { writeBunnyGrounds };
