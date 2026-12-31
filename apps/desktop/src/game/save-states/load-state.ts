/* @layer bridge-wasm @kind logic */
import { checkLoadable, stripStamp, getModule, getProfileId, whenCoreReady, markStateLoaded, reassertAfterSaveLoad, memfsSavePath } from '@rotp/game-core';
import { log } from '../../log-bus';
import * as savesStore from '../../storage/saves-store';
import { keepFilesBeforeLoad } from '../../storage/sram-backups';
import { pollInventoryState } from '../tracker';
import { reassertLiveFlagsAfterLoad } from '../live-settings';
import { notifyStateLoaded } from '@app/randomizer/rotp-randomizer/notify-state-loaded';
import { restoreMusicPosition } from '../msu-save-glue';
import { noteStateLoaded, stateLoadRefused } from '../run';
import { resumeDialogAfterLoad } from '../state-dialog';
import { restoreRules } from '@app/mods/rules/restore-rules';

const loadSlot = async (slot: number): Promise<boolean> => {
  log.app(`[LoadState] loadState(${slot}) called`);
  if (!(await whenCoreReady())) {
    log.error(`[LoadState] Slot ${slot} not loaded: the core never became ready`);
    return false;
  }
  const mod = getModule();
  const profileId = getProfileId();
  if (!mod || !profileId) {
    log.error(`[LoadState] Slot ${slot} not loaded: no module or no profileId`);
    return false;
  }
  try {
    log.app(`[LoadState] Reading slot ${slot} from disk (profileId=${profileId})...`);
    const buffer = await savesStore.readState(profileId, slot);
    if (!buffer) {
      log.app(`[LoadState] No save state file on disk for slot ${slot}`);
      return false;
    }
    log.app(`[LoadState] Got ${buffer.byteLength} bytes from disk`);

    const verdict = checkLoadable(buffer);
    if (!verdict.ok) {
      log.error(`[LoadState] Refusing slot ${slot}: ${verdict.message}`);
      return false;
    }

    await keepFilesBeforeLoad(profileId);

    const savePath = memfsSavePath(slot);
    const arr = new Uint8Array(stripStamp(buffer));
    log.app(`[LoadState] Writing ${arr.byteLength} bytes to MEMFS ${savePath}`);
    mod.FS.writeFile(savePath, arr);

    const { exists } = mod.FS.analyzePath(savePath);
    log.app(`[LoadState] MEMFS verify: ${savePath} exists=${exists}`);

    log.app(`[LoadState] Calling ccall('WasmLoadState', slot=${slot})...`);
    mod.ccall('WasmLoadState', null, ['number'], [slot]);
    log.app(`[LoadState] ccall returned; state loaded`);

    reassertLiveFlagsAfterLoad();
    resumeDialogAfterLoad(mod, verdict.stamp);
    restoreRules(verdict.stamp.mods ?? null);
    notifyStateLoaded();
    reassertAfterSaveLoad();
    markStateLoaded();
    noteStateLoaded(verdict.stamp.run);
    await restoreMusicPosition(profileId, 'quick', slot);
    pollInventoryState(true);

    return true;
  } catch (err) {
    log.error(`[LoadState] EXCEPTION: ${err instanceof Error ? err.message : String(err)}`);
    if (err instanceof Error && err.stack) log.error(`[LoadState] ${err.stack}`);
    return false;
  }
};

const loadState = (slot: number): Promise<boolean> => (stateLoadRefused() ? Promise.resolve(false) : loadSlot(slot));

export { loadState };
