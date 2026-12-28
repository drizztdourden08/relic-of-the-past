/* @layer renderer-hooks @kind hook */
import { useCallback, useMemo } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { romTargetArt } from '@app/game/sprite-packs';
import { BUILDINGS } from '../sprite-pack-host.constants';
import type { SpritePackHost } from '../sprite-pack-host.type';
import { startPackPreview } from '../start-pack-preview';
import { useOnPacks } from './useOnPacks';
import { usePackInGame } from './usePackInGame';
import { useStudioEdits } from './useStudioEdits';
import { useStudioFiles } from './useStudioFiles';
import { useStudioPacks } from './useStudioPacks';
import { useStudioReload } from './useStudioReload';

const useSpritePackHost = (): SpritePackHost => {
  const onPacks = useOnPacks();
  const { romFile, onIds, reorderPacks } = onPacks;
  useStudioReload(romFile);
  const packs = useStudioPacks(onIds);
  const { createPack, savePack, removePack, duplicatePack } = useStudioEdits(onPacks);
  const { importPack, exportPack, makePackage } = useStudioFiles();
  const { setPackOn, playWith } = usePackInGame(onPacks);

  const loadGameArt = useCallback(
    async (target: SpriteTargetRecord) => (await romTargetArt(romFile, [target])).get(target.id) ?? null,
    [romFile],
  );
  const startPreview = useCallback<SpritePackHost['startPreview']>((request) => startPackPreview({ ...request, romFile }), [romFile]);

  return useMemo(() => ({
    packs, buildings: BUILDINGS, loadGameArt, startPreview, createPack, savePack, removePack, duplicatePack, reorderPacks, setPackOn,
    exportPack, makePackage, importPack, useInGame: playWith,
  }), [
    createPack, duplicatePack, exportPack, importPack, loadGameArt, makePackage, packs, playWith, removePack, reorderPacks,
    savePack, setPackOn, startPreview,
  ]);
};

export { useSpritePackHost };
