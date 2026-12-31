/* @layer shared-game @kind logic */
import { itemPowerOfValues } from '../item-power/item-power-from-snapshot';
import type { OptionValues } from '../options.type';
import type { ShopBottleContent } from '../shops/shop-price.type';

const uncatchableContentsOf = (values: OptionValues): readonly ShopBottleContent[] =>
  (itemPowerOfValues(values).catchFairies ? [] : ['fairy']);

export { uncatchableContentsOf };
