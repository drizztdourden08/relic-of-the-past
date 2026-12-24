/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { rebuildDir } from './rebuild-dir';

const clearRebuildMarks = async (files: FileStore, romFile: string, marks: readonly string[]): Promise<void> => {
  for (const mark of marks) await files.remove(`${rebuildDir(romFile)}/${mark}`);
};

export { clearRebuildMarks };
