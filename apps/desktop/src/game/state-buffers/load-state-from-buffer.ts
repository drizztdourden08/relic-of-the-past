/* @layer bridge-wasm @kind logic */
import { checkLoadable, stripStamp, getModule, isCoreReady, reassertAfterSaveLoad, markStateLoaded, unlinkScratchFile, SCRATCH_SLOT } from '@rotp/game-core';
import { log } from '../../log-bus';
import { pollInventoryState } from '../tracker';
import { reassertLiveFlagsAfterLoad } from '../live-settings';
import { notifyStateLoaded } from '@app/randomizer/rotp-randomizer/notify-state-loaded';
import { resumeDialogAfterLoad } from '../state-dialog';
import { restoreRules } from '@app/mods/rules/restore-rules';

const loadStateFromBuffer = (buffer: ArrayBuffer, slot = SCRATCH_SLOT): boolean => {
  if (!isCoreReady()) {
    log.error('[LoadState] Refusing buffer: the core is not running yet');
    return false;
  }
  const mod = getModule();
  if (!mod) return false;

  const verdict = checkLoadable(buffer);
  if (!verdict.ok) {
    log.error(`[LoadState] Refusing buffer: ${verdict.message}`);
    return false;
  }

  const savePath = `/saves/save${slot}.sav`;
  mod.FS.writeFile(savePath, new Uint8Array(stripStamp(buffer)));
  mod.ccall('WasmLoadState', null, ['number'], [slot]);
  reassertLiveFlagsAfterLoad();
  resumeDialogAfterLoad(mod, verdict.stamp);
  restoreRules(verdict.stamp.mods ?? null);
  notifyStateLoaded();
  reassertAfterSaveLoad();
  markStateLoaded();
  pollInventoryState(true);
  unlinkScratchFile(mod, savePath);
  return true;
};

export { loadStateFromBuffer };
