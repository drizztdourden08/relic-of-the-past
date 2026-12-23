/* @layer bridge-wasm @kind logic */
import { SCRATCH_SLOT, unlinkScratchFile, withDialogState } from '@rotp/game-core';
import type { EmscriptenModule } from '@rotp/game-core';

/** The save state of `mod`, read from that core's own files. */
const captureState = (mod: EmscriptenModule): ArrayBuffer | null => {
  mod.ccall('WasmSaveState', null, ['number'], [SCRATCH_SLOT]);
  const path = `/saves/save${SCRATCH_SLOT}.sav`;
  if (!mod.FS.analyzePath(path).exists) return null;
  const data = mod.FS.readFile(path);
  const bytes = withDialogState(mod, (data.buffer as ArrayBuffer).slice(data.byteOffset, data.byteOffset + data.byteLength));
  unlinkScratchFile(mod, path);
  return bytes;
};

export { captureState };
