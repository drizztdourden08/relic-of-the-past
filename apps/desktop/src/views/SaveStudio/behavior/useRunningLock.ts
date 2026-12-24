/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import type { RunningLockParams } from '../SaveStudio.type';

const useRunningLock = ({ isGameRunning, runningProfileId }: RunningLockParams) => {
  const isLocked = useCallback(
    (profileId: string): boolean => isGameRunning && (runningProfileId === null || runningProfileId === profileId),
    [isGameRunning, runningProfileId],
  );

  return { isLocked };
};

export { useRunningLock };
