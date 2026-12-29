/* @layer shared-game @kind logic */
import { helperRule } from '../combinators';
import { seedRef } from '../rule-node-build';
import { seedKey } from '../seeded-price';
import type { LocationKey } from '../../location-key.type';
import type { Rule } from '../../world.type';

const sellerAfford = (key: LocationKey): Rule => helperRule('walletAtLeast', seedRef(seedKey.sellerPrice(key)));

export { sellerAfford };
