/* @layer bridge-wasm @kind logic */
import { pushBytes } from '../bridge/wasm-call';
import type { EmscriptenModule } from '../types';
import { clearMinigames } from './clear-minigames';
import { encodeMinigamePrices } from './encode-minigame-prices';
import type { MinigameArms, MinigameItemArm, MinigameListArm } from './minigame-arms.type';
import { setArchery } from './set-archery';
import { DIGGING, STAND_IN_ITEM } from './set-minigames.constants';

const setList = (mod: EmscriptenModule, { game, results, tail, chests, seconds }: MinigameListArm): boolean => {
  if (game === DIGGING) mod.ccall('WasmSetDigSeconds', null, ['number'], [seconds]);
  else mod.ccall('WasmSetMinigameChests', null, ['number', 'number'], [game, chests]);
  return pushBytes(mod, 'WasmSetMinigameList', new Uint8Array(results), { table: game, tail });
};

const setItem = (mod: EmscriptenModule, { game, item, newItem, messageId, fireId }: MinigameItemArm): boolean =>
  mod.ccall('WasmSetMinigameItem', 'number', ['number', 'number', 'number', 'number', 'number'], [game, item, newItem, messageId, fireId]) === 1;

const setMinigames = (mod: EmscriptenModule, { lists, items, prices, archery }: MinigameArms): boolean => {
  clearMinigames(mod);
  for (const item of items) if (!setItem(mod, item)) setItem(mod, { ...item, newItem: STAND_IN_ITEM, messageId: -1 });
  for (const { game, tail, prices: rounds } of prices) pushBytes(mod, 'WasmSetMinigamePrices', encodeMinigamePrices(rounds), { table: game, tail });
  if (archery !== undefined) setArchery(mod, archery);
  const taken = lists.filter((list) => setList(mod, list));
  return lists.length === 0 || taken.length > 0;
};

export { setMinigames };
