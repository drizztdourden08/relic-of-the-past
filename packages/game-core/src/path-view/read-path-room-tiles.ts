/* @layer bridge-wasm @kind logic */
import { coreNumberCall } from '../dev-tools/core-number-call';
import type { DevCore } from '../dev-tools/dev-tools.type';
import { ROOM_TILE_BYTES } from './path-view.constants';

const readPathRoomTiles = (core: DevCore): Uint8Array | null => {
  const base = coreNumberCall(core, 'WasmPathRoomTiles');
  return base <= 0 ? null : core.HEAPU8.slice(base, base + ROOM_TILE_BYTES);
};

export { readPathRoomTiles };
