/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import type { NamePackUse } from '@rotp/languages';
import { listProfiles } from './list-profiles';

const namePackUses = async (files: FileStore, romFile: string): Promise<NamePackUse[]> => {
  const uses: NamePackUse[] = [];
  for (const profile of await listProfiles(files)) {
    const packs = Array.isArray(profile.namePacks) ? profile.namePacks.filter((id) => typeof id === 'string') : [];
    if (packs.length === 0 || profile.romFile !== romFile) continue;
    uses.push({ setId: profile.language ?? GAME_ROM_LANGUAGE, packs });
  }
  return uses;
};

export { namePackUses };
