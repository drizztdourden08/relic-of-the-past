/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import type { RunSummary } from '@rotp/run-record';
import { loadRunIndex } from '@app/storage/profile-data-store';
import { RUN_HISTORY_ROWS } from '../RunHistory.constants';

const useRunHistory = (profileId: string): RunSummary[] => {
  const [runs, setRuns] = useState<RunSummary[]>([]);

  useEffect(() => {
    let live = true;
    void loadRunIndex(profileId).then((index) => {
      if (live) setRuns(index.runs.slice(-RUN_HISTORY_ROWS).reverse());
    });
    return () => {
      live = false;
    };
  }, [profileId]);

  return runs;
};

export { useRunHistory };
