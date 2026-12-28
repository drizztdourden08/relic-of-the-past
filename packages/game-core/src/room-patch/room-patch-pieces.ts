/* @layer bridge-wasm @kind logic */
import type { RoomPatchRecord } from '@rotp/game-data';
import { findOne, gameScreenIdOf } from '@rotp/game-data';
import type { RoomPatchPiece } from './room-patch.type';

const roomOf = (patch: RoomPatchRecord): number | null => {
  const screen = findOne('screen', (record) => record.id === patch.screen);
  const gameId = screen === undefined ? null : gameScreenIdOf(screen);
  return gameId?.kind === 'room' ? gameId.room : null;
};

const roomPatchPieces = (patches: readonly RoomPatchRecord[]): RoomPatchPiece[] | null => {
  const pieces: RoomPatchPiece[] = [];
  for (const patch of patches) {
    const room = roomOf(patch);
    if (room === null) return null;
    patch.pieces.forEach(({ side, position, doorType }) => pieces.push({ room, side, position, doorType }));
  }
  return pieces;
};

export { roomPatchPieces };
