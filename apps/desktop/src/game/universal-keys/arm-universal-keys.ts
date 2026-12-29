/* @layer bridge-wasm @kind logic */
import { ENTRANCE_ANY, OW_AREA_ANY, getModule } from '@rotp/game-core';
import { UNIVERSAL_KEY } from '@rotp/game-data';
import { CANONICAL_SLOTS, KEY_SHOPS, itemKeyName, resolveLocalItemId } from '@rotp/randomizer';
import type { UniversalKeys } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';
import { setShopSlotOverride } from '../shop-overrides';
import { ENDLESS_DEPTH, RUPEES } from './arm-universal-keys.constants';

const armUniversalKeys = (keys?: UniversalKeys): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmSetUniversalKeys', null, ['number'], [keys === undefined ? 0 : 1]);
  setSeedTableActive('universal-keys', keys !== undefined);
  const keyId = resolveLocalItemId(itemKeyName(UNIVERSAL_KEY));
  if (keys === undefined || keyId === undefined) return;
  for (const { shop, price } of keys.shelves) {
    const index = KEY_SHOPS.find(({ id }) => id === shop)?.slot;
    const slot = CANONICAL_SLOTS.find(({ canonicalIndex }) => canonicalIndex === index);
    if (slot === undefined) continue;
    const { canonicalIndex, roomId, entrance, owArea, subtype } = slot;
    setShopSlotOverride({
      slotIndex: canonicalIndex, roomId, entrance: entrance ?? ENTRANCE_ANY, owArea: owArea ?? OW_AREA_ANY, subtype,
      depthIndex: 0, depth: ENDLESS_DEPTH, currency: RUPEES, amount: price,
    }, keyId);
  }
  log.randomizer(`[Randomizer] Universal keys on, ${keys.shelves.length} shops sell them`);
};

export { armUniversalKeys };
