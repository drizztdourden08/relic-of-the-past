/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { listProfiles } from './list-profiles';

const romsUsingPack = async (files: FileStore, packId: string): Promise<string[]> => {
  const using = (await listProfiles(files)).filter((profile) => profile.namePacks?.includes(packId) ?? false);
  return [...new Set(using.map((profile) => profile.romFile))];
};

export { romsUsingPack };
