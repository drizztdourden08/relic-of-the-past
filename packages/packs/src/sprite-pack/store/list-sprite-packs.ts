/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import type { OrderedSpritePack } from '../build-table/build-table.type';
import { getSpritePack } from './get-sprite-pack';
import { SPRITE_PACKS_DIR } from './sprite-pack-store.constants';

const listSpritePacks = async (files: FileStore): Promise<OrderedSpritePack[]> => {
  const ids = await files.list(SPRITE_PACKS_DIR).catch(() => []);
  const packs = await Promise.all([...ids].sort().map((id) => getSpritePack(files, id)));
  return packs.filter((pack) => pack !== null);
};

export { listSpritePacks };
