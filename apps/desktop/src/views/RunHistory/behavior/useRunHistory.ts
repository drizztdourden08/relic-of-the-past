/* @layer renderer-components @kind hook */
import { useEffect, useMemo, useState } from 'react';
import type { RunSummary } from '@rotp/run-record';
import { runData } from '@app/storage/run-data';
import { useRunStore } from '@app/stores/run-store';
import { RUN_HISTORY_ROWS } from '../RunHistory.constants';

const useRunHistory = (profileId: string): RunSummary[] => {
  const [stored, setStored] = useState<readonly RunSummary[]>([]);
  const liveIndex = useRunStore((s) => s.index);
  const isLive = useRunStore((s) => s.profileId === profileId);

  useEffect(() => {
    let live = true;
    void runData.loadIndex(profileId).then((index) => {
      if (live) setStored(index.runs);
    });
    return () => {
      live = false;
    };
  }, [profileId, isLive]);

  return useMemo(() => {
    const runs = isLive && liveIndex.runs.length > 0 ? liveIndex.runs : stored;
    return runs.slice(-RUN_HISTORY_ROWS).reverse();
  }, [isLive, liveIndex, stored]);
};

export { useRunHistory };
