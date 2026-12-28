/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { EMPTY_STATE_COUNTS } from '@rotp/run-record';
import type { StateCounts } from '@rotp/run-record';
import { loadStateCounts } from '@app/storage/profile-data-store';

const useStateCounts = (profileId: string, refreshKey: unknown): StateCounts => {
  const [counts, setCounts] = useState<StateCounts>(EMPTY_STATE_COUNTS);

  useEffect(() => {
    let live = true;
    void loadStateCounts(profileId).then((next) => {
      if (live) setCounts(next);
    });
    return () => {
      live = false;
    };
  }, [profileId, refreshKey]);

  return counts;
};

export { useStateCounts };
