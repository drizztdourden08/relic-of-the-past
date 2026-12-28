/* @layer shared-hud @kind logic */
import { bakeEnterExit } from './bake-enter-exit';
import { bakeGate } from './bake-gate';
import { bakeValue } from './bake-value';
import type { HudTransition } from '../../types/hud-motion';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakeTransition = (transition: HudTransition | undefined, scope: Scope): HudTransition | undefined => {
  if (transition === undefined) return undefined;
  return {
    ...transition,
    duration: bakeValue(transition.duration, scope) as Value,
    ...(transition.when !== undefined ? { when: bakeGate(transition.when, scope) } : {}),
    ...(transition.enter ? { enter: bakeEnterExit(transition.enter, scope) } : {}),
    ...(transition.exit ? { exit: bakeEnterExit(transition.exit, scope) } : {}),
  };
};

export { bakeTransition };
