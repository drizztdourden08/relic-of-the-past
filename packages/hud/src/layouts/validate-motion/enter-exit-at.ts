/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { checkKeys, isRecord, oneOf } from '../validate-box';
import { validateValue } from '../validate-value';
import { easingAt } from './easing-at';
import { propertiesDurationAt } from './properties-duration-at';
import { scaleFromAt } from './scale-from-at';
import { ENTER_EXIT_KEYS, ENTER_EXIT_PROPERTIES, SCREEN_SIDES } from './validate-motion.constants';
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
  checkKeys(value, ENTER_EXIT_KEYS, path, issues);
  const core = propertiesDurationAt(value, { allowed: ENTER_EXIT_PROPERTIES }, path, { issues, context });
  if (!core) return undefined;
  const easing = easingAt(value.easing, `${path}.easing`, issues);
  const scaleFrom = scaleFromAt(value.scaleFrom, `${path}.scaleFrom`, issues, context);
  const from = oneOf(value.from, SCREEN_SIDES, `${path}.from`, issues);
  const distance = validateValue(value.distance, `${path}.distance`, issues, context);
  return {
    ...core, ...(easing ? { easing } : {}), ...(scaleFrom !== undefined ? { scaleFrom } : {}),
    ...(from ? { from } : {}), ...(distance !== undefined ? { distance } : {}),
  };
};

export { enterExitAt };
