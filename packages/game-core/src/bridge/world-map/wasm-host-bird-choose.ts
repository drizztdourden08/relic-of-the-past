/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';
import { STAY } from './world-map-facts.constants';

const wasmHostBirdChoose = (landing: number | null): boolean =>
  numberCall('WasmHostBirdChoose', 0, { argTypes: ['number'], args: [landing === null ? STAY : landing - 1] }) !== 0;

export { wasmHostBirdChoose };
