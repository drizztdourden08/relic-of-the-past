/* @layer bridge-wasm @kind logic */
import { callWhenRunning, numberCall, pushBytes } from '../wasm-call';
import { CLEAR_CALL } from './play-together.constants';

/** Puts player |slot| into the picture as |block| shows them, or takes them out. True when the core took it. */
const wasmSetOtherPlayer = (slot: number, block: Uint8Array | null): boolean => {
  if (block !== null) return callWhenRunning(false, (mod) => pushBytes(mod, 'WasmSetOtherPlayer', block, slot));
  numberCall('WasmSetOtherPlayer', 0, { argTypes: [...CLEAR_CALL], args: [slot, 0, 0] });
  return true;
};

export { wasmSetOtherPlayer };
