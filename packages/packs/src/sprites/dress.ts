/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { dressedStemOf } from './dressed-stem-of';
import { pngsIn } from './pngs-in';
import { spriteDir } from './sprite-dir';
import type { DressRequest } from './sprites.type';
import { undress } from './undress';

const dress = async (files: FileStore, { romFile, pictures, turn }: DressRequest): Promise<string | null> => {
  const names = await pngsIn(files, romFile);
  if (names.size === 0) return null;
  const dressed = `${dressedStemOf(romFile)} ${turn}).sfc`;
  const replaced = new Map(pictures.map(({ name, bytes }) => [name, bytes]));
  await files.remove(spriteDir(dressed));
  await Promise.all([...names].map(async (name) => {
    const bytes = replaced.get(name) ?? await files.readBytes(`${spriteDir(romFile)}/${name}`);
    if (bytes) await files.writeBytes(`${spriteDir(dressed)}/${name}`, bytes);
  }));
  await undress(files, romFile, dressed);
  return dressed;
};

export { dress };
