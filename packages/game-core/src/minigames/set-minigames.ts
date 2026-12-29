/* @layer bridge-wasm @kind logic */
import { pushBytes } from '../bridge/wasm-call';
import type { EmscriptenModule } from '../types';
import { clearMinigames } from './clear-minigames';
import { encodeMinigamePrices } from './encode-minigame-prices';
import type { MinigameArms, MinigameItemArm, MinigameListArm } from './minigame-arms.type';
import { setArchery } from './set-archery';
import { DIGGING } from './set-minigames.constants';

const setList = (mod: EmscriptenModule, { game, results, tail, chests, seconds }: MinigameListArm): boolean => {
  if (game === DIGGING) mod.ccall('WasmSetDigSeconds', null, ['number'], [seconds]);
  else mod.ccall('WasmSetMinigameChests', null, ['number', 'number'], [game, chests]);
  return pushBytes(mod, 'WasmSetMinigameList', new Uint8Array(results), { table: game, tail });
};

const setItem = (mod: EmscriptenModule, { game, item, newItem, messageId, fireId }: MinigameItemArm): boolean =>
  mod.ccall('WasmSetMinigameItem', 'number', ['number', 'number', 'number', 'number', 'number'], [game, item, newItem, messageId, fireId]) === 1;

const setMinigames = (mod: EmscriptenModule, { lists, items, prices, archery }: MinigameArms): boolean => {
  clearMinigames(mod);
  const taken = items.every((item) => setItem(mod, item))
    && lists.every((list) => setList(mod, list))
    && prices.every((price) => pushBytes(mod, 'WasmSetMinigamePrices', encodeMinigamePrices(price.prices), { table: price.game, tail: price.tail }))
    && (archery === undefined || setArchery(mod, archery));
  if (!taken) clearMinigames(mod);
  return taken;
};

export { setMinigames };
