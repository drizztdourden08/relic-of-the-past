/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { itemKeyName, resolveLocalItemId } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const armStartItems = (items: readonly ItemKey[] = []): void => {
  const mod = getModule();
  if (!mod) return;
  mod.ccall('WasmClearStartItems', null, [], []);
  const ids = items.map((item) => resolveLocalItemId(itemKeyName(item)) ?? -1);
  const taken = ids.filter((id) => mod.ccall('WasmAddStartItem', 'number', ['number'], [id]) === 1).length;
  setSeedTableActive('start-items', taken > 0);
  if (taken < items.length) log.error(`[Randomizer] ${items.length - taken} start items have no silent grant`);
  if (items.length > 0) log.randomizer(`[Randomizer] Start items armed: ${taken}`);
};

export { armStartItems };
