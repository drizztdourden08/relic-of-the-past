/* @layer shared-game @kind logic */
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeBunnyGrounds = ({ options: { enemyNumbers, flying } }: World, table: SeedTable): void => {
  const isHurtByAll = enemyNumbers === undefined || Object.values(enemyNumbers.harm).every((percent) => percent > 0);
  const landsAsBunny = flying !== undefined && (flying.rabbitCalls || (flying.bothWorlds && !flying.needsPearl));
  table.set(seedKey.bunny('can-die'), isHurtByAll);
  table.set(seedKey.bunny('lands-by-bird'), landsAsBunny);
};

export { writeBunnyGrounds };
