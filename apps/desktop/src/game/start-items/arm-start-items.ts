/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { NO_START_GEAR, itemKeyName, resolveLocalItemId } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { log } from '../../log-bus';
import { setSeedTableActive } from '../item-power';

const armStartItems = ({ startItems = [], startGear = NO_START_GEAR }: Pick<Placement, 'startGear' | 'startItems'>): void => {
  const mod = getModule();
  if (!mod) return;
  const { items: gear, bombs, arrows, rupees, from } = startGear;
  const items = [...startItems, ...(from === 'file' ? gear : [])];
  mod.ccall('WasmClearStartItems', null, [], []);
  mod.ccall('WasmSetStartRupees', null, ['number'], [rupees]);
  mod.ccall('WasmSetStartAmmo', null, ['number', 'number'], [bombs, arrows]);
  const ids = items.map((item) => resolveLocalItemId(itemKeyName(item)) ?? -1);
  const taken = ids.filter((id) => mod.ccall('WasmAddStartItem', 'number', ['number'], [id]) === 1).length;
  setSeedTableActive('start-items', taken + bombs + arrows + rupees > 0 || from === 'server');
  if (taken < items.length) log.error(`[Randomizer] ${items.length - taken} start items have no silent grant`);
  if (items.length > 0) log.randomizer(`[Randomizer] Start items armed: ${taken}`);
};

export { armStartItems };
