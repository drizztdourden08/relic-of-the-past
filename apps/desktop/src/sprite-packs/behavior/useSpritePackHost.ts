/* @layer renderer-hooks @kind hook */
import { useCallback, useMemo } from 'react';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { romTargetArt } from '@app/game/sprite-packs';
import { readRoomPatchArt } from '@app/game/sprite-preview';
import type { SpritePackHost } from '../sprite-pack-host.type';
import { startPackPreview } from '../start-pack-preview';
import { useOnPacks } from './useOnPacks';
import { usePackInGame } from './usePackInGame';
import { useStudioBuildings } from './useStudioBuildings';
import { useStudioBxel } from './useStudioBxel';
import { useStudioEdits } from './useStudioEdits';
import { useStudioFiles } from './useStudioFiles';
import { useStudioPacks } from './useStudioPacks';
import { useStudioReload } from './useStudioReload';
import { useStudioTask } from './useStudioTask';

const useSpritePackHost = (): SpritePackHost => {
  const onPacks = useOnPacks();
  const { romFile, onIds, reorderPacks } = onPacks;
  useStudioReload(romFile);
  const packs = useStudioPacks(onIds);
  const buildings = useStudioBuildings();
  const { createPack, savePack, removePack, duplicatePack } = useStudioEdits(onPacks);
  const { importPack, exportPack, makePackage } = useStudioFiles();
  const { setPackOn, playWith } = usePackInGame(onPacks);
  const bxel = useStudioBxel({ romFile, packs, savePack });
  const run = useStudioTask();

  const loadGameArt = useCallback(
    async (target: SpriteTargetRecord) => (await romTargetArt(romFile, [target])).get(target.id) ?? null,
    [romFile],
  );
  const loadBuildingArt = useCallback((buildingId: string) => readRoomPatchArt(romFile, buildingId), [romFile]);
  const startPreview = useCallback<SpritePackHost['startPreview']>(
    (request) => run(() => startPackPreview({ ...request, romFile }), { ok: false, failure: 'core-failed' }),
    [romFile, run],
  );

  return useMemo(() => ({
    packs, buildings, loadGameArt, loadBuildingArt, startPreview, createPack, savePack, removePack, duplicatePack, reorderPacks,
    setPackOn, exportPack, makePackage, importPack, useInGame: playWith, bxel,
  }), [
    buildings, bxel, createPack, duplicatePack, exportPack, importPack, loadBuildingArt, loadGameArt, makePackage, packs, playWith,
    removePack, reorderPacks, savePack, setPackOn, startPreview,
  ]);
};

export { useSpritePackHost };
