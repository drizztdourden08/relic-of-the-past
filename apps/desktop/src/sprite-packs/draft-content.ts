/* @layer renderer-lib @kind logic */
import { getSpriteTarget } from '@rotp/game-data';
import { SpritePackError } from '@rotp/packs';
import type { SpritePackContent } from '@rotp/packs';
import { romTargetArt, targetsOfPacks } from '@app/game/sprite-packs';
import { readSpritePacks } from '@app/storage/sprite-packs-store';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { contentOfStudioPack } from './content-of-studio-pack';

const draftContent = async (pack: StudioPack, romFile: string): Promise<SpritePackContent> => {
  const [stored] = await readSpritePacks([pack.id]);
  if (!stored) throw new SpritePackError('missing', pack.id);
  const drawn = pack.replacements.map(({ target }) => getSpriteTarget(target)).filter((target) => target !== undefined);
  const art = await romTargetArt(romFile, [...new Set([...targetsOfPacks([stored]), ...drawn])]);
  return contentOfStudioPack(stored.content, pack, art);
};

export { draftContent };
