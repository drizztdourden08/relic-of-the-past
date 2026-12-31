/* @layer shared-game @kind logic */
import { BEE_SHOP_KEY } from '../../gba/gba-keys.constants';
import { BEE_SHOP_SHELVES } from '../shop-slot-facts';
import { normalizeEnabled } from '../shop-scope';
import { SHOP_SLOT_ROWS } from '../shop-slot-options';
import type { OptionValues } from '../../options.type';

const enabledSlotsOf = (values: OptionValues): readonly number[] => normalizeEnabled([
  ...SHOP_SLOT_ROWS.filter((row) => (values[row.key] ?? row.defaultOn) === true).map((row) => row.canonicalIndex),
  ...(values[BEE_SHOP_KEY] === true ? BEE_SHOP_SHELVES : []),
]);

export { enabledSlotsOf };
