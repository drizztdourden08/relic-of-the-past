/* @layer shared-hud @kind types */
import type { HudAnimation, HudEnterExitTransition, HudTransition } from '../../types/hud-motion';
import type { Value } from '../../types/hud-value';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

interface EnumArraySpec<T extends string> {
  allowed: readonly T[];
  allowEmpty?: boolean;
}

interface MotionSite {
  issues: Issues;
  context: ValueContext;
}

interface OptionalAnimationParts {
  when: string | undefined;
  delay: HudAnimation['delay'];
  easing: HudAnimation['easing'];
}

interface PropertiesDuration<T extends string> {
  properties: T[];
  duration: Value;
}

interface TransitionParts {
  easing: HudTransition['easing'];
  when: string | undefined;
  enter: HudEnterExitTransition | undefined;
  exit: HudEnterExitTransition | undefined;
}

export type { EnumArraySpec, MotionSite, OptionalAnimationParts, PropertiesDuration, TransitionParts };
