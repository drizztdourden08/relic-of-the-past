/* @layer renderer-hooks @kind hook */
import { useCallback } from 'react';
import { useInstalledActions } from '@app/hooks/useInstalledActions';
import { useInstalledKind } from '@app/hooks/useInstalledKind';
import { copySpritePack, newSpritePack, removeSpritePack } from '@app/storage/sprite-packs-store';
import { markSpritePacksChanged } from '@app/stores/sprite-packs-store';
import { useSpriteStudioStore } from '@app/stores/sprite-studio-store';
import type { StudioPack } from '@app/stores/sprite-studio-store';
import { emptyContent } from '../empty-content';
import { idsWithout } from '../ids-without';
import { inTurn } from '../in-turn';
import { writeDraft } from '../write-draft';
import type { useOnPacks } from './useOnPacks';
import { useStudioTask } from './useStudioTask';

const useStudioEdits = ({ romFile, setOnIds }: Pick<ReturnType<typeof useOnPacks>, 'romFile' | 'setOnIds'>) => {
  const run = useStudioTask();
  const { packFor } = useInstalledKind('sprites', null);
  const { uninstall, duplicate } = useInstalledActions();

  const createPack = useCallback((name: string) => run(async () => {
    const id = await inTurn(() => newSpritePack(emptyContent(name)));
    useSpriteStudioStore.getState().setEdited(id, true);
    return id;
  }, ''), [run]);

  const savePack = useCallback(async (pack: StudioPack) => {
    if (packFor(pack.id)) return false;
    useSpriteStudioStore.getState().draw(pack);
    return run(async () => {
      await writeDraft(pack.id, romFile);
      return true;
    }, false);
  }, [packFor, romFile, run]);

  const removePack = useCallback((packId: string) => run(async () => {
    const installed = packFor(packId);
    if (installed && !(await uninstall(installed))) return;
    await setOnIds((now) => idsWithout(now, packId));
    useSpriteStudioStore.getState().forget(packId);
    if (installed) markSpritePacksChanged();
    else await inTurn(() => removeSpritePack(packId));
  }, undefined), [packFor, run, setOnIds, uninstall]);

  const duplicatePack = useCallback((packId: string) => run(async () => {
    const installed = packFor(packId);
    const id = await inTurn(() => (installed ? duplicate(installed) : copySpritePack(packId)));
    if (installed) markSpritePacksChanged();
    return id;
  }, null), [duplicate, packFor, run]);

  return { createPack, savePack, removePack, duplicatePack };
};

export { useStudioEdits };
