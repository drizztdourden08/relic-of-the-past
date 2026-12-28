/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';
import { ROOM_PATCH_PROBE } from './room-patch.constants';
import type { RoomPatchProbe } from './room-patch.type';

const readRoomPatchProbe = (mod: EmscriptenModule): RoomPatchProbe | null => {
  const read = (what: number): number => mod.ccall('WasmProbeRoomPatch', 'number', ['number'], [what]);
  if (read(ROOM_PATCH_PROBE.pieces) < 0) return null;
  return {
    pieces: read(ROOM_PATCH_PROBE.pieces),
    uploads: read(ROOM_PATCH_PROBE.uploads),
    gateOpen: read(ROOM_PATCH_PROBE.gateOpen) === 1,
    roomPatched: read(ROOM_PATCH_PROBE.roomPatched) === 1,
  };
};

export { readRoomPatchProbe };
