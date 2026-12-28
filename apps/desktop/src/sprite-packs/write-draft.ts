/* @layer renderer-lib @kind logic */
import { SpritePackError } from '@rotp/packs';
import { romTargetArt, targetsOfPacks } from '@app/game/sprite-packs';
import { keepSpritePack, readSpritePacks } from '@app/storage/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import { getSpriteTarget } from '@rotp/game-data';
import { contentOfStudioPack } from './content-of-studio-pack';
import { inTurn } from './in-turn';

const writeDraft = (packId: string, romFile: string): Promise<void> => inTurn(async () => {
  const draft = useSpriteStudioStore.getState().drafts[packId];
  if (!draft || draft.saved) return;
  const [stored] = await readSpritePacks([packId]);
  if (!stored) throw new SpritePackError('missing', packId);
  const drawn = draft.pack.replacements.map(({ target }) => getSpriteTarget(target)).filter((target) => target !== undefined);
  const art = await romTargetArt(romFile, [...new Set([...targetsOfPacks([stored]), ...drawn])]);
  await keepSpritePack(packId, await contentOfStudioPack(stored.content, draft.pack, art));
  useSpriteStudioStore.getState().markSaved(draft);
});

export { writeDraft };
