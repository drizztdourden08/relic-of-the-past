/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { SPRITE_PACK_EXTENSION } from '@rotp/hub-contracts';
import { writeSpritePack } from '../archive/write-sprite-pack';
import type { SpritePackContent } from '../sprite-pack.type';
import { spritePackPath } from './sprite-pack-path';

const saveSpritePack = async (files: FileStore, id: string, content: SpritePackContent): Promise<void> => {
  const bytes = await writeSpritePack({ ...content, manifest: { ...content.manifest, id } });
  await files.mkdir(spritePackPath(id));
  await files.writeBytes(spritePackPath(id, `pack${SPRITE_PACK_EXTENSION}`), bytes);
};

export { saveSpritePack };
