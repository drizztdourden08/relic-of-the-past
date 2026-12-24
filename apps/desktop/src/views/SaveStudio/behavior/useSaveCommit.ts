/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { pendingWrites } from '@rotp/game-core';
import type { SaveCommitParams } from '../SaveStudio.type';

const useSaveCommit = ({ target, draft, saveFile }: SaveCommitParams) => {
  const save = useCallback(async (): Promise<boolean> => {
    if (target === null || draft === null) return false;
    const writes = pendingWrites(draft);
    return writes.length === 0 ? true : saveFile(target, writes);
  }, [target, draft, saveFile]);

  return { save };
};

export { useSaveCommit };
