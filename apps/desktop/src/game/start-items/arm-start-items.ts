/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { itemKeyName, resolveLocalItemId } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const armStartItems = ({ startItems = [], startGear }: Pick<Placement, 'startGear' | 'startItems'>): void => {
  const mod = getModule();
  if (!mod) return;
  const { rupees = 0 } = startGear ?? {};
  const items = [...startItems, ...(startGear?.from === 'file' ? startGear.items : [])];
  mod.ccall('WasmClearStartItems', null, [], []);
  mod.ccall('WasmSetStartRupees', null, ['number'], [rupees]);
  const ids = items.map((item) => resolveLocalItemId(itemKeyName(item)) ?? -1);
  const taken = ids.filter((id) => mod.ccall('WasmAddStartItem', 'number', ['number'], [id]) === 1).length;
  setSeedTableActive('start-items', taken > 0 || rupees > 0);
  if (taken < items.length) log.error(`[Randomizer] ${items.length - taken} start items have no silent grant`);
  if (items.length > 0) log.randomizer(`[Randomizer] Start items armed: ${taken}`);
};

export { armStartItems };
