/* @layer shared-game @kind logic */
import { buildItemRuleEntries } from '../tables/item-rules';
import type { World } from '../../world.type';

const registerItemRules = (world: World): void => {
  for (const entry of buildItemRuleEntries(world)) {
    if (!world.locationsByKey.has(entry.location)) continue;
    const before = world.itemRules.get(entry.location);
    const { allowed } = entry;
    world.itemRules.set(entry.location, before === undefined ? allowed : (item) => before(item) && allowed(item));
  }
};

export { registerItemRules };
