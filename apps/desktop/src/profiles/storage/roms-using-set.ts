/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { listProfiles } from './list-profiles';

const romsUsingSet = async (files: FileStore, setId: string): Promise<string[]> => {
  const using = (await listProfiles(files)).filter((profile) => (profile.language ?? GAME_ROM_LANGUAGE) === setId);
  return [...new Set(using.map((profile) => profile.romFile))];
};

export { romsUsingSet };
