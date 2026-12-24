/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { rebuildDir } from './rebuild-dir';

const rebuildMarks = (files: FileStore, romFile: string): Promise<string[]> => files.list(rebuildDir(romFile));

export { rebuildMarks };
