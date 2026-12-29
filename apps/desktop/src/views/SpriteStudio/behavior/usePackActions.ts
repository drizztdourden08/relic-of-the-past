/* @layer renderer-hooks @kind logic */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import type { SpriteStudioHost, StudioPack, StudioReplacement } from '../SpriteStudio.type';
import { movePack } from './move-pack';
import { packWith } from './pack-with';
import { packWithout } from './pack-without';

const usePackActions = (host: SpriteStudioHost, pack: StudioPack | undefined, onCreated: (packId: string) => void) => {
  const t = useT();
  const { packs, createPack, duplicatePack, importPack, reorderPacks, savePack } = host;

  const create = useCallback(async () => {
    onCreated(await createPack(t('views-sprite-studio:packs.newName')));
  }, [createPack, onCreated, t]);

  const openFile = useCallback(async () => {
    const packId = await importPack();
    if (packId) onCreated(packId);
  }, [importPack, onCreated]);

  const copy = useCallback(async () => {
    const packId = pack ? await duplicatePack(pack.id) : null;
    if (packId) onCreated(packId);
  }, [duplicatePack, onCreated, pack]);

  const move = useCallback((packId: string, by: number) => {
    void reorderPacks(movePack(packs.map((candidate) => candidate.id), packId, by));
  }, [packs, reorderPacks]);

  const saveReplacement = useCallback(
    async (replacement: StudioReplacement) => (pack ? savePack(packWith(pack, replacement)) : false),
    [pack, savePack],
  );

  const backToGameArt = useCallback((entryId: string) => {
    if (pack) void savePack(packWithout(pack, entryId));
  }, [pack, savePack]);

  const addBuilding = useCallback((entryId: string) => {
    if (pack) void savePack({ ...pack, edited: true, roomPatches: [...pack.roomPatches, entryId] });
  }, [pack, savePack]);

  return { create, openFile, copy, move, saveReplacement, backToGameArt, addBuilding };
};

export { usePackActions };
