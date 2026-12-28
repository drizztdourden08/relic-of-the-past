/* @layer bridge-wasm @kind logic */
import { allRoomPatches } from '@rotp/game-data';
import type { RoomPatchRecord } from '@rotp/game-data';
import type { OrderedSpritePack } from '@rotp/packs';

const patchesOfPacks = (packs: readonly OrderedSpritePack[]): RoomPatchRecord[] => {
  const wanted = new Set(packs.flatMap(({ content }) => content.manifest.roomPatches));
  return allRoomPatches().filter(({ id }) => wanted.has(id));
};

export { patchesOfPacks };
