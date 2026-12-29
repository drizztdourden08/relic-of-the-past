/* @layer shared-game @kind logic */
import { createRng } from '../../../rng';
import type { GrovePotValues } from '../blocks/grove-fields.type';
import type { GroveOpens, GrovePotRules, GrovePriceWay, GroveTrick } from '../grove.type';
import { grovePricesOf } from './grove-prices-of';

const grovePotRulesOf = (seed: string, values: GrovePotValues): GrovePotRules | undefined => {
  const { way, opens, pots, moves, tricks, pays, price, rupees } = values;
  if (way === 'original') return undefined;
  return {
    opens: opens as GroveOpens, pots, moves, tricks: tricks as readonly GroveTrick[], pays: pays === 'triple' ? 3 : 2,
    prices: grovePricesOf(createRng(`${seed}:grove:pots:prices`), price as GrovePriceWay, rupees),
  };
};

export { grovePotRulesOf };
