/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { dressedStemOf } from './dressed-stem-of';
import { SPRITES_DIR } from './sprites.constants';

const undress = async (files: FileStore, romFile: string, kept?: string): Promise<void> => {
  const stem = dressedStemOf(romFile);
  const sets = (await files.list(SPRITES_DIR)).filter((name) => name.startsWith(stem) && `${name}.sfc` !== kept);
  for (const name of sets) await files.remove(`${SPRITES_DIR}/${name}`);
};

export { undress };
