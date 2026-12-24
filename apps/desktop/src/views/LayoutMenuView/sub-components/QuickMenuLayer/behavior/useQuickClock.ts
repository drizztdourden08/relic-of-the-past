/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { wasmSetPaused, wasmStepFrames } from '@rotp/game-core';
import { resolveValue } from '@rotp/hud';
import type { HudQuickMenu } from '@rotp/hud';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { SHORTEST_STEP_MS, SLOW_STEP_MS } from '../../../LayoutMenuView.constants';

const useQuickClock = ({ game, slowStep = SLOW_STEP_MS }: HudQuickMenu): void => {
  const step = Math.max(SHORTEST_STEP_MS, resolveValue(slowStep, {}));

  useEffect(() => {
    if (game === 'run') return;
    wasmSetPaused(true);
    const timer = game === 'slow' ? setInterval(() => wasmStepFrames(1), step) : undefined;
    return () => {
      clearInterval(timer);
      if (!peekInputManager()?.isPaused()) wasmSetPaused(false);
    };
  }, [game, step]);
};

export { useQuickClock };
