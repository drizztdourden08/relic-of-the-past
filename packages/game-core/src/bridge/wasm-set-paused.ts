/* @layer bridge-wasm @kind logic */
import { boolArg } from './bool-arg';
import { coreHold } from './core-hold';
import { voidCall } from './wasm-call';

const wasmSetPaused = (paused: boolean): void => voidCall('WasmSetPaused', boolArg(paused || coreHold.on));

export { wasmSetPaused };
