/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmFileSelectRuns = (): boolean => numberCall('WasmFileSelectRuns', 0) !== 0;

export { wasmFileSelectRuns };
