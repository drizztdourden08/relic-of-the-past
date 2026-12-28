/* @layer renderer-app @kind logic */
import type { DevCore } from '@rotp/game-core';
import { ALL_SHOP_SLOT_LOCATIONS } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';

const soldShelves = (core: DevCore): LocationKey[] => [...ALL_SHOP_SLOT_LOCATIONS.values()]
  .filter(({ slot, depthIndex }) =>
    depthIndex < Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [slot.canonicalIndex])))
  .map(({ key }) => key);

export { soldShelves };
