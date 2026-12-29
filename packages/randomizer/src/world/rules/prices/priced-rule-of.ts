/* @layer shared-game @kind logic */
import { POND_LOCATION_SET } from '../../pond/pond-rungs';
import { SELLER_PLACES } from '../../sellers';
import { canAfford } from './can-afford';
import { pondAfford } from './pond-afford';
import { sellerAfford } from './seller-afford';
import type { LocationKey } from '../../location-key.type';
import type { Rule } from '../../world.type';

const pricedRuleOf = (key: LocationKey, price: number): Rule => {
  if (POND_LOCATION_SET.has(key)) return pondAfford(key);
  return SELLER_PLACES.some(({ location }) => location === key) ? sellerAfford(key) : canAfford(price);
};

export { pricedRuleOf };
