/* @layer bridge-wasm @kind logic */
import { HEADER, HEADER_WORDS } from './core-frame.constants';
import type { CoreReader, CoreRoom } from './core-frame.type';
import { readCoreRoom } from './read-core-room';

const roomOfCore = (core: CoreReader): CoreRoom | null => {
  const pointer = core.call('WasmLightSceneFrame'), heap = core.bytes();
  if (!pointer) return null;
  const header = new Int32Array(heap.buffer, heap.byteOffset + pointer, HEADER_WORDS).slice();
  return readCoreRoom(heap, (name) => header[HEADER[name]] ?? 0);
};

export { roomOfCore };
