/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { clearRebuildMarks } from './clear-rebuild-marks';
import { MARK_RADIX } from './rebuild.constants';
import { rebuildDir } from './rebuild-dir';
import { rebuildMarks } from './rebuild-marks';

const newMark = (): string => `${Date.now().toString(MARK_RADIX)}-${Math.random().toString(MARK_RADIX).slice(2)}`;

const markOne = async (files: FileStore, romFile: string): Promise<void> => {
  const older = await rebuildMarks(files, romFile);
  const mark = newMark();
  await files.writeText(`${rebuildDir(romFile)}/${mark}`, mark);
  await clearRebuildMarks(files, romFile, older);
};

const markForRebuild = async (files: FileStore, romFiles: readonly string[]): Promise<void> => {
  await Promise.all(romFiles.map((romFile) => markOne(files, romFile)));
};

export { markForRebuild };
