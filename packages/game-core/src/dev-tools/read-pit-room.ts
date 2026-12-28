/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from './core-number-call';
import type { DevCore } from './dev-tools.type';

const readPitRoom = (core: DevCore): number | null => {
  const room = coreNumberCall(core, 'WasmDevPitRoom');
  return room < 0 ? null : room;
};

export { readPitRoom };
