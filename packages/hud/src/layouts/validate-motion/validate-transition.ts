/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, reportMissing } from '../validate-box';
import { validateValue } from '../validate-value';
import { easingAt } from './easing-at';
import { enterExitAt } from './enter-exit-at';
import { enumArrayAt } from './enum-array-at';
import { gateAt } from './gate-at';
import { TRANSITION_KEYS, TRANSITION_ONLY_NAMES, TRANSITION_PROPERTIES } from './validate-motion.constants';
import type { Issues } from '../validate-box';
import type { HudTransition } from '../../types/hud-motion';
import type { ValueContext } from '../validate-value.type';
import type { TransitionParts } from './validate-motion.type';

const coreAt = (
  value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext,
): Pick<HudTransition, 'properties' | 'duration'> | undefined => {
  const spec = { allowed: TRANSITION_PROPERTIES, allowEmpty: true };
  const properties = enumArrayAt(value.properties, spec, `${path}.properties`, issues);
  const duration = validateValue(value.duration, `${path}.duration`, issues, context);
  if (duration === undefined) {
    const message = ISSUE.needs('transition', 'duration');
    return reportMissing(value.duration, { path: `${path}.duration`, message }, issues);
  }
  return properties && { properties, duration };
};

const gateContextOf = (context: ValueContext): ValueContext => (
  { ...context, extraNames: [...(context.extraNames ?? []), ...TRANSITION_ONLY_NAMES] }
);

const partsAt = (value: Record<string, unknown>, path: string, issues: Issues, context: ValueContext): TransitionParts => ({
  easing: easingAt(value.easing, `${path}.easing`, issues),
  when: gateAt(value.when, `${path}.when`, issues, gateContextOf(context)),
  enter: enterExitAt(value.enter, `${path}.enter`, issues, context),
  exit: enterExitAt(value.exit, `${path}.exit`, issues, context),
});

const optionalParts = ({ easing, when, enter, exit }: TransitionParts): Partial<HudTransition> => ({
  ...(easing ? { easing } : {}), ...(when ? { when } : {}), ...(enter ? { enter } : {}), ...(exit ? { exit } : {}),
});

const validateTransition = (
  value: unknown, path: string, issues: Issues, context: ValueContext = {},
): HudTransition | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) { issues.push({ path, message: ISSUE.object('transition') }); return undefined; }
  checkKeys(value, TRANSITION_KEYS, path, issues);
  const core = coreAt(value, path, issues, context);
  if (!core) return undefined;
  const parts = partsAt(value, path, issues, context);
  if (core.properties.length === 0 && parts.enter === undefined && parts.exit === undefined) {
    issues.push({ path, message: ISSUE.emptyTransition() });
    return undefined;
  }
  return { ...core, ...optionalParts(parts) };
};

export { validateTransition };
