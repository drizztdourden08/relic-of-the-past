/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmSetPlayTogether = (isOn: boolean): void => voidCall('WasmSetPlayTogether', { argTypes: ['number'], args: [isOn ? 1 : 0] });

export { wasmSetPlayTogether };
