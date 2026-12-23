/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { getProfileId } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { addPlayMinute } from './add-play-minute';
import { MINUTE_MS } from './play-time.constants';

const usePlayClock = (): void => {
  const playing = useGameUIStore((s) => s.mode !== 'title' && s.mode !== 'loading');

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => { addPlayMinute(getProfileId()); }, MINUTE_MS);
    return () => clearInterval(timer);
  }, [playing]);
};

export { usePlayClock };
