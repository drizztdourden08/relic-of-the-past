/* @layer bridge-wasm @kind logic */
import { getModule } from '@rotp/game-core';
import { isZspr, PLAYER_SPRITE_MEMFS_PATH } from '@rotp/packs';

/** The sheet this player wears, or null in the game's own. */
const readWornSheet = (): Uint8Array<ArrayBuffer> | null => {
  try {
    const bytes = getModule()?.FS.readFile(PLAYER_SPRITE_MEMFS_PATH);
    return bytes instanceof Uint8Array && isZspr(bytes) ? new Uint8Array(bytes) : null;
  } catch {
    return null;
  }
};

export { readWornSheet };
