/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { spriteDir } from './sprite-dir';
import type { SpriteBuffer } from './sprites.type';

const addSprites = async (files: FileStore, romFile: string, buffers: readonly SpriteBuffer[]): Promise<void> => {
  for (const { name, bytes } of buffers) await files.writeBytes(`${spriteDir(romFile)}/${name}`, bytes);
};

export { addSprites };
