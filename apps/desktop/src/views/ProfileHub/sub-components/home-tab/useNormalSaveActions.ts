/* @layer renderer-components @kind hook */
import { useState, useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { captureTimedState } from '@app/game/run';
import { saveMusicPosition } from '@app/game/msu-save-glue';
import { log } from '@app/log-bus';
import * as savesStore from '@app/storage/saves-store';
import { useDateFormatOptions } from '@app/hooks/useDateFormatOptions';
import { captureCanvasScreenshot } from './capture-canvas-screenshot';
import { defaultSaveName } from './default-save-name';
import { loadStoredSave } from './load-stored-save';
import { STORED_SAVE_READERS } from './load-stored-save.constants';
import { startForLoad } from './start-for-load';
import type { UseNormalSaveActionsParams } from './home-tab.type';

const useNormalSaveActions = (params: UseNormalSaveActionsParams) => {
  const { profileId, isGameRunning, onStartGame, loadNormalSaves } = params;
  const t = useT();
  const dates = useDateFormatOptions();
  const [busyNormal, setBusyNormal] = useState<string | null>(null);

  const handleCreateNormalSave = useCallback(async (typed: string): Promise<string | null> => {
    const state = captureTimedState();
    if (!state) return null;
    const name = typed.trim() || defaultSaveName(t, dates);
    log.app(`Creating normal save: "${name}"`);
    const created = await savesStore.createNormalSave(profileId, name, state, await captureCanvasScreenshot());
    await saveMusicPosition(profileId, 'normal', created.id);
    await loadNormalSaves();
    return created.id;
  }, [profileId, loadNormalSaves, t, dates]);

  const handleLoadNormal = useCallback(async (id: string) => {
    setBusyNormal(id);
    const buffer = await STORED_SAVE_READERS.normal(profileId, id);
    if (await startForLoad(buffer, isGameRunning, onStartGame, t) && buffer) await loadStoredSave(profileId, 'normal', id, buffer);
    setBusyNormal(null);
  }, [profileId, isGameRunning, onStartGame, t]);

  const handleOverwriteNormal = useCallback(async (id: string) => {
    const state = captureTimedState();
    if (!state) return;
    setBusyNormal(id);
    log.app(`Overwriting normal save: ${id}`);
    await savesStore.overwriteNormalSave(profileId, id, state, await captureCanvasScreenshot());
    await saveMusicPosition(profileId, 'normal', id);
    await loadNormalSaves();
    setBusyNormal(null);
  }, [profileId, loadNormalSaves]);

  const handleDeleteNormal = useCallback(async (id: string) => {
    setBusyNormal(id);
    await savesStore.deleteNormalSave(profileId, id);
    await loadNormalSaves();
    setBusyNormal(null);
  }, [profileId, loadNormalSaves]);

  const handleRenameNormal = useCallback(async (id: string, newName: string) => {
    await savesStore.renameNormalSave(profileId, id, newName);
    await loadNormalSaves();
  }, [profileId, loadNormalSaves]);

  return {
    busyNormal, handleCreateNormalSave, handleLoadNormal, handleOverwriteNormal, handleDeleteNormal, handleRenameNormal,
  };
};

export { useNormalSaveActions };
