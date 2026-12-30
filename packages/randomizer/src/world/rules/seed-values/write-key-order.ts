/* @layer shared-game @kind logic */
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeKeyOrder = ({ options: { accessibility, dungeonKeys } }: World, table: SeedTable): void => {
  table.set(seedKey.keyOrder('may-stay-shut'), accessibility !== undefined && accessibility !== 'full');
  table.set(seedKey.keyOrder('big-doors-wait'), dungeonKeys?.bigSkeleton !== true);
};

export { writeKeyOrder };
