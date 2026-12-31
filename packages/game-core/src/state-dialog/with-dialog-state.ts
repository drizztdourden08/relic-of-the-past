/* @layer bridge-wasm @kind logic */
import type { EmscriptenModule } from '../types';
import { wasmGetDialogHookState } from '../bridge/dialog';
import { modMemorySource } from '../state-stamp/mod-memory-source';
import { stampAtCapture } from '../state-stamp/stamp-at-capture';

const toBase64 = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes));

const withDialogState = (mod: EmscriptenModule, data: ArrayBuffer): ArrayBuffer => {
  try {
    const blob = wasmGetDialogHookState(mod);
    const mods = modMemorySource.take();
    if (!blob && mods === null) return data;
    return stampAtCapture(data, { ...(blob ? { dialog: toBase64(blob) } : {}), ...(mods === null ? {} : { mods }) });
  } catch {
    return data;
  }
};

export { withDialogState };
