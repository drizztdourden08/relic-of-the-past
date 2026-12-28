/* @layer renderer-lib @kind logic */
import { importSpritePack } from '@rotp/packs';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';
import { platformFiles } from '../platform-files';

const addSpritePack = async (bytes: Uint8Array): Promise<{ id: string; name: string }> => {
  const added = await importSpritePack(platformFiles(), bytes);
  markSpritePacksChanged();
  return added;
};

export { addSpritePack };
