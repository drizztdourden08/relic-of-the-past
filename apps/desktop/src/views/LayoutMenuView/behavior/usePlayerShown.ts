/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { showPlayer } from '@rotp/game-core';

const usePlayerShown = (shown: boolean): void => {
  useEffect(() => {
    showPlayer(shown);
    return () => showPlayer(false);
  }, [shown]);
};

export { usePlayerShown };
