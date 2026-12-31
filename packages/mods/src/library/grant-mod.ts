/* @layer packages @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { FoundMod } from '../read/read-mod.type';
import { aboutMod } from './about-mod';
import { accessKeysOf } from './access-keys-of';

const grantMod = async (files: FileStore, { id, manifest }: FoundMod): Promise<void> => {
  const about = await aboutMod.read(files, id);
  await aboutMod.write(files, id, { ...about, granted: accessKeysOf(manifest) });
};

export { grantMod };
