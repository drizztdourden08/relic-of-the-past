/* @layer bridge-wasm @kind logic */
import { callWhenRunning } from '../wasm-call';

const wasmFreeOriginalFrame = (): void => {
  callWhenRunning<void>(undefined, (mod) => { mod.ccall('WasmFreeOriginalFrame', null, [], []); });
};

export { wasmFreeOriginalFrame };
