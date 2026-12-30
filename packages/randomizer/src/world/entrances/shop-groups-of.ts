/* @layer shared-game @kind logic */
import { doorsByWorld } from './doors-by-world';
import { SHOP_DOORS } from './shop-doors.constants';
import type { EntranceGroups, EntranceSetting } from './entrances.type';

const shopGroupsOf = ({ shops, worlds, keep }: Pick<EntranceSetting, 'keep' | 'shops' | 'worlds'>): EntranceGroups =>
  (shops === 'original' ? [] : doorsByWorld(SHOP_DOORS.filter(({ id }) => !keep.includes(id)), worlds));

export { shopGroupsOf };
