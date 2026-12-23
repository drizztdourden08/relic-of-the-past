/* @layer renderer-hud @kind hook */
import type { HudHeroPoseRule } from '@rotp/hud';
import { useMotionClock } from '../../../behavior/useMotionClock';
import { useReducedMotion } from '../../../behavior/useReducedMotion';
import type { DrawnSurface, HeroMoment } from '../HudDrawnNode.type';
import { heroMoment } from './hero-moment';

const useHeroMoment = (
  rules: readonly HudHeroPoseRule[], { dataScope, clockOverrideMs }: DrawnSurface,
): HeroMoment => {
  const reducedMotion = useReducedMotion();
  const moves = rules.some(({ time, step }) => time !== undefined || step !== undefined);
  const nowMs = useMotionClock(moves && !reducedMotion, clockOverrideMs);
  return heroMoment(rules, dataScope, nowMs);
};

export { useHeroMoment };
