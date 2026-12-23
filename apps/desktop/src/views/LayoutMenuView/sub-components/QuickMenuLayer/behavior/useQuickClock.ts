/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { wasmSetPaused, wasmStepFrames } from '@rotp/game-core';
import type { HudQuickMenu } from '@rotp/hud';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { SLOW_STEP_MS } from '../../../LayoutMenuView.constants';

const useQuickClock = (game: HudQuickMenu['game']): void => {
  useEffect(() => {
    if (game === 'run') return;
    wasmSetPaused(true);
    const timer = game === 'slow' ? setInterval(() => wasmStepFrames(1), SLOW_STEP_MS) : undefined;
    return () => {
      clearInterval(timer);
      if (!peekInputManager()?.isPaused()) wasmSetPaused(false);
    };
  }, [game]);
};

export { useQuickClock };
