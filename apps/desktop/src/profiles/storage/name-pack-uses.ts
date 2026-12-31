/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import type { NamePackUse } from '@rotp/languages';
import { isModPack } from '@rotp/mods';
import { playedNamePacks } from '../played-name-packs';
import { listProfiles } from './list-profiles';

const setsOf = ({ language = GAME_ROM_LANGUAGE }: Pick<Profile, 'language'>): string[] => (isModPack(language) ? [language, GAME_ROM_LANGUAGE] : [language]);

const namePackUses = async (files: FileStore, romFile: string): Promise<NamePackUse[]> => {
  const uses: NamePackUse[] = [];
  for (const profile of await listProfiles(files)) {
    const packs = playedNamePacks(profile);
    if (packs.length === 0 || profile.romFile !== romFile) continue;
    const alone = profile.modNamePacks !== undefined && profile.namePacks !== undefined ? [profile.namePacks] : [];
    uses.push(...setsOf(profile).flatMap((setId) => [packs, ...alone].map((one) => ({ setId, packs: one }))));
  }
  return uses;
};

export { namePackUses };
