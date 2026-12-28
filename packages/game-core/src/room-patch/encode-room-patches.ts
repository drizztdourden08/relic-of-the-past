/* @layer bridge-wasm @kind logic */
import { ROOM_PATCH_PIECE_BYTES, ROOM_PATCH_SIDES } from './room-patch.constants';
import type { RoomPatchPiece } from './room-patch.type';

const encodeRoomPatches = (pieces: readonly RoomPatchPiece[]): Uint8Array => {
  const bytes = new Uint8Array(pieces.length * ROOM_PATCH_PIECE_BYTES);
  const view = new DataView(bytes.buffer);
  pieces.forEach((piece, i) => {
    const at = i * ROOM_PATCH_PIECE_BYTES;
    view.setUint16(at, piece.room, true);
    view.setUint8(at + 2, ROOM_PATCH_SIDES[piece.side]);
    view.setUint8(at + 3, piece.position);
    view.setUint8(at + 4, piece.doorType);
  });
  return bytes;
};

export { encodeRoomPatches };
