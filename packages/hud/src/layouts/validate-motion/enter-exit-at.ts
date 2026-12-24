/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, reportMissing } from '../validate-box';
import { validateValue } from '../validate-value';
import { easingAt } from './easing-at';
import { enumArrayAt } from './enum-array-at';
import { scaleFromAt } from './scale-from-at';
import { ENTER_EXIT_PROPERTIES } from './validate-motion.constants';
import type { HudEnterExitTransition } from '../../types/hud-motion';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const enterExitAt = (
  value: unknown, path: string, issues: Issues, context: ValueContext,
): HudEnterExitTransition | undefined => {
  if (value === undefined) return undefined;
  if (!isRecord(value)) {
    issues.push({ path, message: ISSUE.shape('{ properties, duration, easing? }') });
    return undefined;
  }
  checkKeys(value, ['properties', 'duration', 'easing', 'scaleFrom'], path, issues);
  const properties = enumArrayAt(value.properties, { allowed: ENTER_EXIT_PROPERTIES }, `${path}.properties`, issues);
  const duration = validateValue(value.duration, `${path}.duration`, issues, context);
  if (duration === undefined) {
    const message = ISSUE.needs('transition', 'duration');
    return reportMissing(value.duration, { path: `${path}.duration`, message }, issues);
  }
  if (properties === undefined) return undefined;
  const easing = easingAt(value.easing, `${path}.easing`, issues);
  const scaleFrom = scaleFromAt(value.scaleFrom, `${path}.scaleFrom`, issues, context);
  return {
    properties, duration, ...(easing ? { easing } : {}), ...(scaleFrom !== undefined ? { scaleFrom } : {}),
  };
};

export { enterExitAt };
