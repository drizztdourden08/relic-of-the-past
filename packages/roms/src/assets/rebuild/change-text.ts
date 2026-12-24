/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { markForRebuild } from './mark-for-rebuild';

const changeText = async <Result>(files: FileStore, romFiles: readonly string[], change: () => Promise<Result>): Promise<Result> => {
  await markForRebuild(files, romFiles);
  const result = await change();
  await markForRebuild(files, romFiles);
  return result;
};

export { changeText };
