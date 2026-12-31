/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import type { NamePackUse } from '@rotp/languages';
import { playedNamePacks } from '../played-name-packs';
import { listProfiles } from './list-profiles';

const namePackUses = async (files: FileStore, romFile: string): Promise<NamePackUse[]> => {
  const uses: NamePackUse[] = [];
  for (const profile of await listProfiles(files)) {
    const packs = playedNamePacks(profile);
    if (packs.length === 0 || profile.romFile !== romFile) continue;
    const setId = profile.language ?? GAME_ROM_LANGUAGE;
    uses.push({ setId, packs });
    if (profile.modNamePacks !== undefined && profile.namePacks !== undefined) uses.push({ setId, packs: profile.namePacks });
  }
  return uses;
};

export { namePackUses };
