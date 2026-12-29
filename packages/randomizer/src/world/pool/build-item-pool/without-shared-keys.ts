/* @layer shared-game @kind logic */
import { isSharedKey } from '../../universal-keys';
import type { ItemKey } from '../../item-ids';
import type { WorldDungeon } from '../../region.type';
import type { WorldOptions } from '../../world.type';

const withoutSharedKeys = (items: readonly ItemKey[], { smallKey }: WorldDungeon, options: WorldOptions): readonly ItemKey[] =>
  (isSharedKey(smallKey, options) ? items.filter((item) => item !== smallKey) : items);

export { withoutSharedKeys };
