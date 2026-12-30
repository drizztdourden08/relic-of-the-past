/* @layer shared-game @kind logic */
import { doorsByWorld } from './doors-by-world';
import { FIRST_KEY_SHOP } from './entrance-story.constants';
import { SHOP_DOORS } from './shop-doors.constants';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const shopGroupsOf = (
  { shops, worlds, keep }: Pick<EntranceSetting, 'keep' | 'shops' | 'worlds'>, isFirstKeyShopNeeded = false,
): EntranceGroups => {
  if (shops === 'original') return [];
  return doorsByWorld(SHOP_DOORS.filter(({ id }) => !keep.includes(id) && !(isFirstKeyShopNeeded && id === FIRST_KEY_SHOP)), worlds);
};

export { shopGroupsOf };
