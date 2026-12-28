/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import * as savesStore from '../../storage/saves-store';
import { getModule, getProfileId, isCoreReady, captureGameFrameBlob, memfsSavePath } from '@rotp/game-core';
import { saveMusicPosition } from '../msu-save-glue';
import { noteStateSaved, stateSaveRefused } from '../run';
import { withDialogState } from '../state-dialog';

const captureScreenshotBestEffort = async (): Promise<ArrayBuffer | undefined> => {
  try {
    const blob = await captureGameFrameBlob();
    if (!blob) return undefined;
    const screenshotAb = await blob.arrayBuffer();
    log.app(`[SaveState] Screenshot captured (${(screenshotAb.byteLength / 1024).toFixed(0)} KB)`);
    return screenshotAb;
  } catch {
    return undefined;
  }
};

const saveState = async (slot: number): Promise<boolean> => {
  const mod = getModule();
  const profileId = getProfileId();
  log.app(`[SaveState] saveState(${slot}) called with module=${Boolean(mod)}, profileId=${profileId}`);
  if (!isCoreReady() || !mod || !profileId) {
    log.error(`[SaveState] Slot ${slot} not saved: the core is not running yet`);
    return false;
  }
  if (stateSaveRefused()) return false;
  try {
    log.app(`[SaveState] Calling ccall('WasmSaveState', slot=${slot})...`);
    mod.ccall('WasmSaveState', null, ['number'], [slot]);
    log.app('[SaveState] ccall returned');

    const savePath = memfsSavePath(slot);
    const { exists } = mod.FS.analyzePath(savePath);
    log.app(`[SaveState] MEMFS ${savePath} exists=${exists}`);
    if (!exists) {
      log.app('[SaveState] ABORT: file not found in MEMFS after ccall');
      return false;
    }

    const data = mod.FS.readFile(savePath);
    log.app(`[SaveState] Read ${data.byteLength} bytes from MEMFS`);

    const ab = withDialogState(mod, (data.buffer as ArrayBuffer).slice(data.byteOffset, data.byteOffset + data.byteLength));
    const screenshot = await captureScreenshotBestEffort();
    log.app(`[SaveState] Writing ${ab.byteLength} bytes (profileId=${profileId}, slot=${slot})...`);
    await savesStore.writeState(profileId, slot, ab, screenshot);
    log.app(`[SaveState] Slot ${slot} persisted to disk`);

    await saveMusicPosition(profileId, 'quick', slot);
    noteStateSaved();

    return true;
  } catch (err) {
    log.error(`[SaveState] EXCEPTION: ${err instanceof Error ? err.message : String(err)}`);
    if (err instanceof Error && err.stack) log.error(`[SaveState] ${err.stack}`);
    return false;
  }
};

export { saveState };
