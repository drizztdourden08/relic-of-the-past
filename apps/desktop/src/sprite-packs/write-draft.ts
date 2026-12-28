/* @layer renderer-lib @kind logic */
import { keepSpritePack } from '@app/storage/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import { draftContent } from './draft-content';
import { inTurn } from './in-turn';

const writeDraft = (packId: string, romFile: string): Promise<void> => inTurn(async () => {
  const draft = useSpriteStudioStore.getState().drafts[packId];
  if (!draft || draft.saved) return;
  await keepSpritePack(packId, await draftContent(draft.pack, romFile));
  useSpriteStudioStore.getState().markSaved(draft);
});

export { writeDraft };
