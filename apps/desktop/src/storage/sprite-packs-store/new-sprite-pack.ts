/* @layer renderer-lib @kind logic */
import { pickFreeSpritePackId } from '@rotp/packs';
import type { SpritePackContent } from '@rotp/packs';
import { platformFiles } from '../platform-files';
import { keepSpritePack } from './keep-sprite-pack';

const newSpritePack = async (content: SpritePackContent): Promise<string> => {
  const id = await pickFreeSpritePackId(platformFiles(), content.manifest.name);
  await keepSpritePack(id, content);
  return id;
};

export { newSpritePack };
