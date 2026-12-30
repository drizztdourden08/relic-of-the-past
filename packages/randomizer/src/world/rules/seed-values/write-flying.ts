/* @layer shared-game @kind logic */
import { LANDINGS, MOUNTAIN_LANDING, ORIGINAL_FLYING } from '../../flying';
import { seedKey } from '../seeded-price';
import type { World } from '../../world.type';
import type { SeedTable } from '../rules.type';

const writeFlying = ({ options: { flying } }: World, table: SeedTable): void => {
  const { bothWorlds, crossesOnceBeen, needsPearl, rabbitCalls, light, dark } = flying ?? ORIGINAL_FLYING;
  table.set(seedKey.flying('comes'), flying !== undefined);
  table.set(seedKey.flying('crosses'), bothWorlds && !crossesOnceBeen);
  table.set(seedKey.flying('needs-pearl'), needsPearl);
  table.set(seedKey.flying('rabbit-calls'), rabbitCalls);
  for (const landing of LANDINGS.map(Number)) {
    const isUnknown = light.onlyBeen && landing === MOUNTAIN_LANDING;
    table.set(seedKey.flying(`light-${landing}`), !isUnknown && light.landings.includes(landing));
    table.set(seedKey.flying(`dark-${landing}`), !dark.onlyBeen && dark.landings.includes(landing));
  }
};

export { writeFlying };
