/* @layer bridge-wasm @kind logic */
import type { RoomPatchRecord } from '@rotp/game-data';
import type { EmscriptenModule } from '../types';
import { clearRoomPatches } from './clear-room-patches';
import { encodeRoomPatches } from './encode-room-patches';
import { ROOM_PATCH_DOOR_POSITIONS, ROOM_PATCH_MAX_PIECES } from './room-patch.constants';
import type { RoomPatchPiece, RoomPatchProblem } from './room-patch.type';
import { roomPatchPieces } from './room-patch-pieces';

const isByte = (value: number, limit: number): boolean => Number.isInteger(value) && value >= 0 && value < limit;

const isPiece = (piece: RoomPatchPiece): boolean => isByte(piece.position, ROOM_PATCH_DOOR_POSITIONS) && isByte(piece.doorType, 256);

const pushBytes = (mod: EmscriptenModule, bytes: Uint8Array): boolean => {
  const ptr = mod.ccall('malloc', 'number', ['number'], [bytes.length]);
  if (ptr === 0) return false;
  mod.HEAPU8.set(bytes, ptr);
  const taken = mod.ccall('WasmSetRoomPatches', 'number', ['number', 'number'], [ptr, bytes.length]);
  mod.ccall('free', null, ['number'], [ptr]);
  return taken === 1;
};

const applyRoomPatches = (mod: EmscriptenModule, patches: readonly RoomPatchRecord[]): RoomPatchProblem | null => {
  clearRoomPatches(mod);
  const pieces = roomPatchPieces(patches);
  if (pieces === null) return 'unknown-screen';
  if (pieces.length === 0) return null;
  if (pieces.length > ROOM_PATCH_MAX_PIECES) return 'too-many-pieces';
  if (!pieces.every(isPiece)) return 'bad-piece';
  return pushBytes(mod, encodeRoomPatches(pieces)) ? null : 'refused';
};

export { applyRoomPatches };
