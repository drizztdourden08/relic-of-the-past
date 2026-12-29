/* @layer bridge-wasm @kind logic */
import { numberCall } from '../wasm-call';

const wasmSharedDoorTwin = (room: number, door: number): number | null => {
  const twin = numberCall('WasmSharedDoorTwin', -1, { argTypes: ['number', 'number'], args: [room, door] });
  return twin < 0 ? null : twin;
};

export { wasmSharedDoorTwin };
