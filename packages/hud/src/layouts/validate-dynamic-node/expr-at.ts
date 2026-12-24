/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { validateValue } from '../validate-value';
import type { Issues } from '../validate-box';
import type { ValueContext } from '../validate-value.type';

const exprAt = (value: unknown, path: string, issues: Issues, context: ValueContext): string | undefined => {
  if (typeof value !== 'string' || !value.trim()) {
    issues.push({ path, message: ISSUE.text('filled-expression') });
    return undefined;
  }
  const checked = validateValue({ from: 'data', expr: value }, path, issues, context);
  return checked === undefined ? undefined : value;
};

export { exprAt };
