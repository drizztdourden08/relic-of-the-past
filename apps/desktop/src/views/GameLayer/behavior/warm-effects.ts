/* @layer renderer-components @kind logic */
import { buildStateOf, hasOpenBuilds, stepBuilds, stopWaiting } from '@rotp/game-core';
import { WARM_AFTER_MS, WARM_STEP_MS } from './effect-warmup.constants';
import type { WarmEffect } from './effect-warmup.type';
import { openWarmEffect } from './open-warm-effect';
import type { EffectName } from './useCanvasOverlayLoop.type';

const warmed = new Set<EffectName>();

const warmEffects = (names: readonly EffectName[]): (() => void) => {
  let preparing: EffectName | undefined;
  let left = names.filter((name) => !warmed.has(name)), current: WarmEffect | null = null;
  const step = (): void => {
    stepBuilds();
    if (!current || !hasOpenBuilds(current.canvas)) {
      if (current && preparing && buildStateOf(current.canvas) === 'ready') warmed.add(preparing);
      current?.close();
      const next = left.shift();
      current = next ? openWarmEffect(next) : null;
      if (!next) return;
      preparing = next;
    }
    setTimeout(step, WARM_STEP_MS);
  };
  const timer = setTimeout(step, WARM_AFTER_MS);
  return () => {
    preparing = undefined;
    left = [];
    if (current) stopWaiting(current.canvas);
    else clearTimeout(timer);
  };
};

export { warmEffects };
