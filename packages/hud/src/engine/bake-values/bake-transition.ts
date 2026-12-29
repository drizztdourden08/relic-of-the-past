/* @layer shared-hud @kind logic */
import { bakeEnterExit } from './bake-enter-exit';
import { bakeGate } from './bake-gate';
import { READS_DELTA } from './bake-transition.constants';
import { bakeValue } from './bake-value';
import type { HudTransition } from '../../types/hud-motion';
import type { Value } from '../../types/hud-value';
import type { Scope } from '../engine.type';

const bakeWhen = (when: string, scope: Scope): string | undefined => (READS_DELTA.test(when) ? when : bakeGate(when, scope));

const bakeTransition = (transition: HudTransition | undefined, scope: Scope): HudTransition | undefined => {
  if (transition === undefined) return undefined;
  return {
    ...transition,
    duration: bakeValue(transition.duration, scope) as Value,
    ...(transition.when !== undefined ? { when: bakeWhen(transition.when, scope) } : {}),
    ...(transition.enter ? { enter: bakeEnterExit(transition.enter, scope) } : {}),
    ...(transition.exit ? { exit: bakeEnterExit(transition.exit, scope) } : {}),
  };
};

export { bakeTransition };
