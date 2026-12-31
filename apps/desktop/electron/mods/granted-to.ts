/* @layer electron-main @kind logic */
import { aboutMod, accessKeysOf, readMod } from '@rotp/mods';
import { createNodeFileStore } from '../lib/node-file-store';

const grantedTo = async (modId: string): Promise<string[]> => {
  const files = createNodeFileStore();
  const read = await readMod(files, modId);
  if (!read.ok) throw new Error('This mod cannot be read.');
  const { granted } = await aboutMod.read(files, modId);
  return accessKeysOf(read.mod.manifest).filter((key) => granted.includes(key));
};

export { grantedTo };
