/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord } from '../validate-box';
import { easingAt } from './easing-at';
import { propertiesDurationAt } from './properties-duration-at';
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
  const core = propertiesDurationAt(value, { allowed: ENTER_EXIT_PROPERTIES }, path, { issues, context });
  if (!core) return undefined;
  const easing = easingAt(value.easing, `${path}.easing`, issues);
  const scaleFrom = scaleFromAt(value.scaleFrom, `${path}.scaleFrom`, issues, context);
  return { ...core, ...(easing ? { easing } : {}), ...(scaleFrom !== undefined ? { scaleFrom } : {}) };
};

export { enterExitAt };
