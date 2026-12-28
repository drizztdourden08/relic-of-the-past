/* @layer renderer-lib @kind logic */
import { removeSpritePack as removeStoredPack } from '@rotp/packs';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';
import { platformFiles } from '../platform-files';
import { listProfiles } from '../profile-store';
import { setProfileSpritePacks } from './set-profile-sprite-packs';

const removeSpritePack = async (packId: string): Promise<void> => {
  for (const { id, spritePacks = [] } of await listProfiles()) {
    if (spritePacks.includes(packId)) await setProfileSpritePacks(id, spritePacks.filter((one) => one !== packId));
  }
  await removeStoredPack(platformFiles(), packId);
  markSpritePacksChanged();
};

export { removeSpritePack };
