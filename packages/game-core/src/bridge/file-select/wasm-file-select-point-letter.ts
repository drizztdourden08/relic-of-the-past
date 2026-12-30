/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmFileSelectPointLetter = (row: number, column: number): boolean => (
  numberCall('WasmFileSelectPointLetter', 0, { argTypes: ['number', 'number'], args: [row, column] }) === 1
);

export { wasmFileSelectPointLetter };
