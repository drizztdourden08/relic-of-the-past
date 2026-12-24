/* @layer bridge-wasm @kind logic */
import { whenCoreReady } from '@rotp/game-core';
import { log } from '../../log-bus';
import * as savesStore from '../../storage/saves-store';
import { keepFilesBeforeLoad } from '../../storage/sram-backups';
import { restoreMusicPosition } from '../msu-save-glue';
import { loadStateFromBuffer } from '../state-buffers';

const loadLastAutoSave = async (profileId: string): Promise<boolean> => {
  if (!(await whenCoreReady())) {
    log.error('[LoadState] Last auto-save not loaded: the core never became ready');
    return false;
  }
  const [latest] = [...(await savesStore.listAutoSaves(profileId))].sort((a, b) => b.timestamp - a.timestamp);
  if (latest === undefined) {
    log.app('[LoadState] No auto-save to load');
    return false;
  }
  const buffer = await savesStore.loadAutoSave(profileId, latest.id);
  if (!buffer) {
    log.error(`[LoadState] Auto-save ${latest.id} has no data on disk`);
    return false;
  }
  log.app(`[LoadState] Loading auto-save ${latest.id} (${buffer.byteLength} bytes)`);
  await keepFilesBeforeLoad(profileId);
  if (!loadStateFromBuffer(buffer)) return false;
  await restoreMusicPosition(profileId, 'auto', latest.id);
  return true;
};

export { loadLastAutoSave };
