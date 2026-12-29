/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmHostMapAsked = (): boolean => numberCall('WasmHostMapAsked', 0) !== 0;

export { wasmHostMapAsked };
