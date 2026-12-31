/* @layer renderer-components @kind logic */
import { hasOpenBuilds, stepBuilds, stopWaiting } from '@rotp/game-core';
import { WARM_AFTER_MS, WARM_STEP_MS } from './effect-warmup.constants';
import type { WarmEffect } from './effect-warmup.type';
import { openWarmEffect } from './open-warm-effect';
import type { EffectName } from './useCanvasOverlayLoop.type';

const warmed = new Set<EffectName>();

const warmEffects = (names: readonly EffectName[]): (() => void) => {
  let left = names.filter((name) => !warmed.has(name)), current: WarmEffect | null = null;
  const step = (): void => {
    stepBuilds();
    if (!current || !hasOpenBuilds(current.canvas)) {
      current?.close();
      const next = left.shift();
      current = next ? openWarmEffect(next) : null;
      if (!next) return;
      warmed.add(next);
    }
    setTimeout(step, WARM_STEP_MS);
  };
  const timer = setTimeout(step, WARM_AFTER_MS);
  return () => {
    left = [];
    if (current) stopWaiting(current.canvas);
    else clearTimeout(timer);
  };
};

export { warmEffects };
