/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import type { RunRecord } from '@rotp/run-record';
import { runData } from '@app/storage/run-data';
import type { ShownRun } from '../RunHistory.type';

const useShownRun = (profileId: string): ShownRun => {
  const [run, setRun] = useState<RunRecord | null>(null);
  const show = useCallback((runId: string) => {
    void runData.load(profileId, runId).then(setRun);
  }, [profileId]);
  const close = useCallback(() => setRun(null), []);
  return { run, show, close };
};

export { useShownRun };
