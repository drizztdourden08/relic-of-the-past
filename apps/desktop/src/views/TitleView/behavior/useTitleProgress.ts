/* @layer renderer-hud @kind hook */
import { useEffect, useState } from 'react';
import type { TitleProgress } from '@rotp/game-data';
import { DEFAULT_PROGRESS } from '@rotp/game-data';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { readTitleProgress } from './read-title-progress';

const useTitleProgress = (profileId: string | null, follows: boolean): TitleProgress => {
  const [progress, setProgress] = useState<TitleProgress>(DEFAULT_PROGRESS);

  useEffect(() => {
    let cancelled = false;
    if (!follows || !profileId) {
      setProgress(DEFAULT_PROGRESS);
      return;
    }
    readTitleProgress(profileId)
      .then((read) => { if (!cancelled) setProgress(read); })
      .catch(() => { if (!cancelled) setProgress(DEFAULT_PROGRESS); });
    return () => { cancelled = true; };
  }, [profileId, follows]);

  return useFedCoreStore((s) => s.fed?.progress) ?? progress;
};

export { useTitleProgress };
