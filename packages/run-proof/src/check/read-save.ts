/* @layer shared-run @kind logic */
import type { ProofCore } from '../core/proof-core.type';
import { SAVE_FILE } from './core-files.constants';

const readSave = (core: ProofCore): Uint8Array => {
  core.ccall('WasmSaveSram', null, [], []);
  return core.FS.readFile(SAVE_FILE);
};

export { readSave };
