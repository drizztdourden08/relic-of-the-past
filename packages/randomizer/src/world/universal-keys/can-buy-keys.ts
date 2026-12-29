/* @layer shared-game @kind logic */
import { walletCapacity } from '../state-helpers-capacity';
import { KEY_SHOPS } from './key-shops.constants';
import type { CollectionState } from '../collection-state.type';

const canBuyKeys = (state: CollectionState): boolean => {
  const { universalKeys } = state.world.options;
  if (universalKeys === undefined) return false;
  const wallet = walletCapacity(state);
  return KEY_SHOPS.some(({ id, region }) =>
    universalKeys.shelves.some(({ shop, price }) => shop === id && price <= wallet) && state.canReachRegion(region));
};

export { canBuyKeys };
