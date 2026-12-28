/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateValue } from '../validate-value';
import type { Value } from '../../types/hud-value';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const shareAt = (value: unknown, path: string, issues: Issues, context: ValueContext): Value | undefined => {
  const share = validateValue(value, path, issues, context);
  if (typeof share === 'number' && (share < 0 || share > 1)) issues.push({ path, message: ISSUE.between(0, 1) });
  return share;
};

export { shareAt };
