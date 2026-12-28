/* @layer renderer-lib @kind logic */
import type { BasedOn } from '@rotp/game-data';
import { copyRefusal } from '@rotp/hub-contracts';
import { SpritePackError, duplicateSpritePack, getSpritePack } from '@rotp/packs';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';
import { LocalizedError } from '../localized-error';
import { platformFiles } from '../platform-files';

const copySpritePack = async (packId: string): Promise<string> => {
  const found = await getSpritePack(platformFiles(), packId);
  if (!found) throw new SpritePackError('missing', packId);
  const { name, author, license, version } = found.content.manifest;
  const refusal = copyRefusal(license);
  if (refusal) throw new LocalizedError(refusal);
  const source: BasedOn = { itemId: '', name, author, license, semver: version };
  const id = await duplicateSpritePack(platformFiles(), packId, source);
  markSpritePacksChanged();
  return id;
};

export { copySpritePack };
