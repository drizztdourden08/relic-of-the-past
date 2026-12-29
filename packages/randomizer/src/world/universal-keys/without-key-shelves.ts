/* @layer shared-game @kind logic */
import { openedSlotIndicesOf } from '../shops/shop-scope';
import { KEY_SHOPS } from './key-shops.constants';
import type { ShopScope } from '../shops/shop-scope.type';
import type { UniversalKeys } from './universal-keys.type';

const withoutKeyShelves = (scope: ShopScope, keys: UniversalKeys | undefined): ShopScope => {
  if (keys === undefined || scope.mode === 'vanilla') return scope;
  const taken = new Set(KEY_SHOPS.filter(({ id }) => keys.shelves.some(({ shop }) => shop === id)).map(({ slot }) => slot));
  const opened = openedSlotIndicesOf(scope).filter((index) => !taken.has(index));
  return { ...scope, mode: 'custom', enabled: opened, slotCount: opened.length };
};

export { withoutKeyShelves };
