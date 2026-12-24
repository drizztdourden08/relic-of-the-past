/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { getHudPack } from './get-hud-pack';
import { HUD_PACKS_DIR } from './hud-pack-store.constants';
import type { InstalledHudPack } from './hud-pack-store.type';

const listHudPacks = async (files: FileStore): Promise<InstalledHudPack[]> => {
  const ids = await files.list(HUD_PACKS_DIR).catch(() => []);
  const packs = await Promise.all([...ids].sort().map((id) => getHudPack(files, id)));
  return packs.filter((pack) => pack !== null);
};

export { listHudPacks };
