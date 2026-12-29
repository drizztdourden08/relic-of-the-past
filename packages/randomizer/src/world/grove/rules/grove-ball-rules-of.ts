/* @layer shared-game @kind logic */
import { createRng } from '../../../rng';
import type { GroveBallValues } from '../blocks/grove-fields.type';
import type { GroveBallRules, GroveOpens, GrovePriceWay } from '../grove.type';
import { grovePricesOf } from './grove-prices-of';

const groveBallRulesOf = (seed: string, values: GroveBallValues): GroveBallRules | undefined => {
  const { way, opens, lose, speed, faster, after, price, rupees } = values;
  if (way === 'original') return undefined;
  return {
    opens: opens as GroveOpens, balls: lose + 1, speed, speedUp: faster, choice: after === 'choose',
    prices: grovePricesOf(createRng(`${seed}:grove:ball:prices`), price as GrovePriceWay, rupees),
  };
};

export { groveBallRulesOf };
