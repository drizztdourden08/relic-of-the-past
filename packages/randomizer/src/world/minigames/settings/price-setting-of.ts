/* @layer shared-game @kind logic */
import type { ShopBottleContent } from '../../shops/shop-price.type';
import type { PriceValues } from '../blocks/block-fields.type';
import type { PriceKind, PriceSetting, PriceWay } from '../minigame.type';

const priceSettingOf = (values: PriceValues): PriceSetting | undefined => {
  const { price, asks, rupees, bombs, arrows, hearts, bottles, rounds } = values;
  if (price === 'original') return undefined;
  return {
    way: price as PriceWay, kinds: asks as readonly PriceKind[], rupees, bombs, arrows, hearts,
    bottles: bottles as readonly ShopBottleContent[], rounds,
  };
};

export { priceSettingOf };
