/* @layer shared-game @kind constants */
import { KEY_SHOPS, canBuyKeys } from '../universal-keys';
import { all, any, helper, region, seedIs, seedRef } from './rule-node-build';
import { seedKey } from './seeded-price';
import type { HelperDefinition } from './helper-definition.type';

const KEY_HELPERS: readonly HelperDefinition[] = [
  {
    name: 'canBuyKeys', params: [], body: (state) => canBuyKeys(state),
    expand: () => any(...KEY_SHOPS.map((shop) => all(
      seedIs(seedKey.sellsKeys(shop.id), true), region(shop.region), helper('walletAtLeast', seedRef(seedKey.keyPrice(shop.id))),
    ))),
  },
];

export { KEY_HELPERS };
