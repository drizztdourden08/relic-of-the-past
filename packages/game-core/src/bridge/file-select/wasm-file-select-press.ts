/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmFileSelectPress = (): boolean => numberCall('WasmFileSelectPress', 0) === 1;

export { wasmFileSelectPress };
