/* @layer bridge-wasm @kind logic */
import { boolArg } from './bool-arg';
import { voidCall } from './wasm-call';

const wasmSetRunClock = (on: boolean): void => voidCall('WasmSetRunClock', boolArg(on));

export { wasmSetRunClock };
