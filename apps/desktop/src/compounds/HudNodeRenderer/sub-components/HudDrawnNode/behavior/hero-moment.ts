/* @layer renderer-hud @kind logic */
import { gateTruthy, resolveValue } from '@rotp/hud';
import type { HudHeroPoseRule } from '@rotp/hud';
import type { StyleScope } from '../../../behavior/hud-node-style.type';
import type { HeroMoment } from '../HudDrawnNode.type';
import { poseInTurn } from './pose-in-turn';

const stepsIn = ({ step }: HudHeroPoseRule, scope: StyleScope, sinceMs: number): number => {
  const stepMs = step === undefined ? 0 : resolveValue(step, scope);
  return stepMs > 0 ? Math.floor(sinceMs / stepMs) : 0;
};

const heroMoment = (rules: readonly HudHeroPoseRule[], scope: StyleScope, nowMs: number): HeroMoment => {
  const met = rules.filter(({ when }) => when === undefined || gateTruthy(when, scope));
  const [first] = met;
  if (!first) return { pose: 'stand', tick: 0 };
  const turn = first.time === undefined
    ? { rule: first, sinceMs: nowMs }
    : poseInTurn(met.filter(({ time }) => time !== undefined), scope, nowMs) ?? { rule: first, sinceMs: nowMs };
  return { pose: turn.rule.pose, tick: stepsIn(turn.rule, scope, turn.sinceMs) };
};

export { heroMoment };
