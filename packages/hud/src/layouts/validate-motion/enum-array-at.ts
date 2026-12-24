/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import type { Issues } from '../validate-box';
import type { EnumArraySpec } from './validate-motion.type';

const enumArrayAt = <T extends string>(
  value: unknown, spec: EnumArraySpec<T>, path: string, issues: Issues,
): T[] | undefined => {
  const { allowed, allowEmpty = false } = spec;
  if (!Array.isArray(value) || (value.length === 0 && !allowEmpty)) {
    issues.push({ path, message: ISSUE.filledList(allowed.join(', ')) });
    return undefined;
  }
  const bad: unknown = value.find((p: unknown) => !(allowed as readonly string[]).includes(p as string));
  if (bad !== undefined) { issues.push({ path, message: ISSUE.onlyOf(allowed, bad) }); return undefined; }
  return value as T[];
};

export { enumArrayAt };
