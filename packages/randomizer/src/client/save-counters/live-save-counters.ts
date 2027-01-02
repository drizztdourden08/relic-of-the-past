/* @layer bridge-wasm @kind logic */
import { WISH_POND_WATERS } from '../wish-pond-rung-keys.constants';
import type { CounterCore, SaveCounters } from './save-counters.type';

const liveSaveCounters = (core: CounterCore): SaveCounters => ({
  soldAt: (shelf) => Number(core.ccall('WasmGetShopSlotSold', 'number', ['number'], [shelf])),
  minigameItemsAt: (game) => Number(core.ccall('WasmMinigameItemsGiven', 'number', ['number'], [game])),
  riddlesSolved: () => Number(core.ccall('WasmRiddlesSolved', 'number', [], [])),
  throwsAt: (id) => {
    const water = WISH_POND_WATERS.find(({ instance }) => instance.id === id);
    return Number(water === undefined
      ? core.ccall('WasmPondThrowsTaken', 'number', [], [])
      : core.ccall('WasmWishPondThrowsTaken', 'number', ['number'], [water.pond]));
  },
});

export { liveSaveCounters };
