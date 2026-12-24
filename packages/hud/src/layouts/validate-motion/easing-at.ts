/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { NAMED_EASINGS, STEPS_AT_LEAST_ONE_RE } from './validate-motion.constants';
import type { Issues } from '../validate-box';

const easingAt = (value: unknown, path: string, issues: Issues): string | undefined => {
  if (value === undefined) return undefined;
  if (typeof value === 'string' && ((NAMED_EASINGS as readonly string[]).includes(value) || STEPS_AT_LEAST_ONE_RE.test(value))) {
    return value;
  }
  issues.push({ path, message: ISSUE.oneOfGot([...NAMED_EASINGS, 'steps(n)'], value) });
  return undefined;
};

export { easingAt };
