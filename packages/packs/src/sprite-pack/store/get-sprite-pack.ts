/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';
import { readSpritePack } from '../archive/read-sprite-pack';
import type { OrderedSpritePack } from '../build-table/build-table.type';
import { spritePackPath } from './sprite-pack-path';

const getSpritePack = async (files: FileStore, id: string): Promise<OrderedSpritePack | null> => {
  try {
    const bytes = await files.readBytes(spritePackPath(id, `pack${SPRITE_PACK_EXTENSION}`));
    return bytes ? { packId: id, content: await readSpritePack(bytes) } : null;
  } catch {
    return null;
  }
};

export { getSpritePack };
