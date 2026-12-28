/* @layer renderer-lib @kind logic */
import { saveSpritePack } from '@rotp/packs';
import type { SpritePackContent } from '@rotp/packs';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';
import { platformFiles } from '../platform-files';

const keepSpritePack = async (packId: string, content: SpritePackContent): Promise<void> => {
  await saveSpritePack(platformFiles(), packId, content);
  markSpritePacksChanged();
};

export { keepSpritePack };
