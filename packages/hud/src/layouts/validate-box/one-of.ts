/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import type { Issues } from './validate-box.type';

const oneOf = <T extends string>(
  value: unknown, allowed: readonly T[], path: string, issues: Issues,
): T | undefined => {
  if (value === undefined) return undefined;
  if (typeof value === 'string' && (allowed as readonly string[]).includes(value)) return value as T;
  issues.push({ path, message: ISSUE.oneOfGot(allowed, value) });
  return undefined;
};

export { oneOf };
