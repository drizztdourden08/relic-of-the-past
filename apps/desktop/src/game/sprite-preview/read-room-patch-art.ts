/* @layer bridge-wasm @kind logic */
import { getRoomPatch } from '@rotp/game-data';
import { roomPatchFrames } from './room-patch-frames';
import type { RoomPatchArt } from './sprite-preview.type';
import { startSpritePreview } from './start-sprite-preview';

const known = new Map<string, RoomPatchArt>();

const readRoomPatchArt = async (romFile: string, patchId: string): Promise<RoomPatchArt | null> => {
  const key = `${romFile}\n${patchId}`;
  const read = known.get(key);
  if (read) return read;
  const patch = getRoomPatch(patchId);
  if (!patch) return null;
  const started = await startSpritePreview({ romFile, target: null, screens: [patch.screen], packs: [] });
  if (!started.ok) return null;
  const art = roomPatchFrames(started.session, patch);
  started.session.stop();
  if (art) known.set(key, art);
  return art;
};

export { readRoomPatchArt };
