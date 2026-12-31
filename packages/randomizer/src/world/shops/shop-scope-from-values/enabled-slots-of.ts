/* @layer shared-game @kind logic */
import { gbaSwitchesOn } from '../../gba/gba-switches-on';
import { BEE_SHOP_SHELVES } from '../shop-slot-facts';
import { normalizeEnabled } from '../shop-scope';
import { SHOP_SLOT_ROWS } from '../shop-slot-options';
import type { OptionValues } from '../../options.type';

const enabledSlotsOf = (values: OptionValues): readonly number[] => normalizeEnabled([
  ...SHOP_SLOT_ROWS.filter((row) => (values[row.key] ?? row.defaultOn) === true).map((row) => row.canonicalIndex),
  ...(gbaSwitchesOn(values).includes('beeShop') ? BEE_SHOP_SHELVES : []),
]);

export { enabledSlotsOf };
