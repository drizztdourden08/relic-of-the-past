/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmFileSelectPoint = (line: number): boolean => (
  numberCall('WasmFileSelectPoint', 0, { argTypes: ['number'], args: [line] }) === 1
);

export { wasmFileSelectPoint };
