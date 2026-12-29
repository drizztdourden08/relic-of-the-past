/* @layer bridge-wasm @kind logic */
import { callWhenRunning, numberCall, pushBytes } from '../wasm-call';
import { CLEAR_CALL } from './play-together.constants';

/** The sheet player |slot| wears, or the game's own. True when the core took it. */
const wasmSetOtherPlayerSheet = (slot: number, sheet: Uint8Array | null): boolean => {
  if (sheet !== null) return callWhenRunning(false, (mod) => pushBytes(mod, 'WasmSetOtherPlayerSheet', sheet, slot));
  numberCall('WasmSetOtherPlayerSheet', 0, { argTypes: [...CLEAR_CALL], args: [slot, 0, 0] });
  return true;
};

export { wasmSetOtherPlayerSheet };
