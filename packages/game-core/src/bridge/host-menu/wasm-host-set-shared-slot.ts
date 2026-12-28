/* @layer bridge-wasm @kind logic */
import { voidCall } from '../wasm-call';

const wasmHostSetSharedSlot = (hudItem: number, value: number): void =>
  voidCall('WasmHostSetSharedSlot', { argTypes: ['number', 'number'], args: [hudItem, value] });

export { wasmHostSetSharedSlot };
