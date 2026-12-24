/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateValue } from '../validate-value';
import { SCALE_FROM_MAX } from './validate-motion.constants';
import type { Value } from '../../types/hud-value';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const scaleFromAt = (value: unknown, path: string, issues: Issues, context: ValueContext): Value | undefined => {
  const scale = validateValue(value, path, issues, context);
  if (typeof scale !== 'number' || (scale >= 0 && scale <= SCALE_FROM_MAX)) return scale;
  issues.push({ path, message: ISSUE.scaleRange(SCALE_FROM_MAX, scale) });
  return undefined;
};

export { scaleFromAt };
