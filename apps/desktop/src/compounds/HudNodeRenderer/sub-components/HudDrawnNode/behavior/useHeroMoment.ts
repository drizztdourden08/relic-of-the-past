/* @layer renderer-hud @kind hook */
import type { HudHeroPoseRule } from '@rotp/hud';
import { useMotionClock } from '../../../behavior/useMotionClock';
import { useReducedMotion } from '../../../behavior/useReducedMotion';
import type { DrawnSurface, HeroMoment } from '../HudDrawnNode.type';
import { EQUIPPED_POSES } from './equipped-poses.constants';
import { equippedPicture } from './equipped-picture';
import { heroMoment } from './hero-moment';

const useHeroMoment = (
  poses: readonly HudHeroPoseRule[], { dataScope, clockOverrideMs, menu }: DrawnSurface,
): HeroMoment => {
  const reducedMotion = useReducedMotion();
  const { hero } = menu ?? {};
  const rules = poses.filter(({ pose }) => !hero?.equipped || !EQUIPPED_POSES[pose] || equippedPicture(hero, { pose, tick: 0 }) !== null);
  const moves = rules.some(({ time, step }) => time !== undefined || step !== undefined);
  const nowMs = useMotionClock(moves && !reducedMotion, clockOverrideMs);
  return heroMoment(rules, dataScope, nowMs);
};

export { useHeroMoment };
