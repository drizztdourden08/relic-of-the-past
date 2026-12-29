/* @layer bridge-wasm @kind logic */
import type { RunIndex } from '@rotp/run-record';
import type { FileEntry } from './run-session.type';

const isCopy = (index: RunIndex, file: FileEntry): boolean =>
  file.hash !== 0
  && Object.entries(index.slots).some(([slot, entry]) => Number(slot) !== file.slot && entry.fingerprint === file.hash);

export { isCopy };
