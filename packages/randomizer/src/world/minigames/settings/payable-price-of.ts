/* @layer shared-game @kind logic */
import { parseCapacityProfile } from '../../capacity';
import type { OptionValues } from '../../options.type';
import { blockedContentsOfValues } from '../../potion-price/potion-price-rule';
import { blockedCurrenciesOfValues } from '../../shops/shop-price-currency-rule';
import { priceCeilingsOf } from '../../shops/shop-price-ceilings';
import { shopPricePlanOf } from '../../shops/shop-price-plan';
import type { NumberRange, PriceKind, PriceSetting } from '../minigame.type';

const under = ([from, to]: NumberRange, ceiling: number): NumberRange => [Math.min(from, ceiling), Math.min(to, ceiling)];

/**
 * The price as the player set it, kept to what a seed with these options lets anyone carry and buy. Hearts stop
 * at half of them: a price of nearly all hearts could need one that lies in the same game.
 */
const payablePriceOf = (setting: PriceSetting, values: OptionValues): PriceSetting => {
  const top = priceCeilingsOf(shopPricePlanOf(values), parseCapacityProfile(values).profile);
  const blocked = new Set<PriceKind>(blockedCurrenciesOfValues(values));
  const unbuyable = new Set(blockedContentsOfValues(values));
  const kinds = setting.kinds.filter((kind) => !blocked.has(kind));
  return {
    ...setting,
    kinds: kinds.length === 0 ? ['rupees'] : kinds,
    rupees: under(setting.rupees, top.rupees),
    bombs: under(setting.bombs, top.bombs),
    arrows: under(setting.arrows, top.arrows),
    hearts: under(setting.hearts, Math.ceil(top.hearts / 2)),
    bottles: setting.bottles.filter((content) => !unbuyable.has(content)),
  };
};

export { payablePriceOf };
