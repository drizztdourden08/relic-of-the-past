/* @layer bridge-wasm @kind logic */
import type { RoomPatchRecord } from '@rotp/game-data';
import { changedBox } from './changed-box';
import { cropFrame } from './crop-frame';
import { ROOM_PATCH_MARGIN } from './sprite-preview.constants';
import type { PreviewSession, RoomPatchArt } from './sprite-preview.type';

const roomPatchFrames = (session: PreviewSession, patch: RoomPatchRecord): RoomPatchArt | null => {
  const frameWith = (patches: RoomPatchRecord[]) => {
    session.showPatches(patches);
    return session.startAgain() ? session.step(1) : null;
  };
  const game = frameWith([]);
  const patched = frameWith([patch]);
  const box = game && patched ? changedBox(game, patched) : null;
  if (!game || !patched || !box) return null;
  return { game: cropFrame(game, box, ROOM_PATCH_MARGIN), patched: cropFrame(patched, box, ROOM_PATCH_MARGIN) };
};

export { roomPatchFrames };
