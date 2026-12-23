/* @layer shared-hud @kind logic */
import type { Issues } from '../validate-box';
import type { EnumArraySpec } from './validate-motion.type';

const enumArrayAt = <T extends string>(
  value: unknown, spec: EnumArraySpec<T>, path: string, issues: Issues,
): T[] | undefined => {
  const { allowed, allowEmpty = false } = spec;
  if (!Array.isArray(value) || (value.length === 0 && !allowEmpty)) {
    issues.push(`${path}: expected a non-empty array of ${allowed.join(', ')}`);
    return undefined;
  }
  const bad: unknown = value.find((p: unknown) => !(allowed as readonly string[]).includes(p as string));
  if (bad !== undefined) { issues.push(`${path}: expected only ${allowed.join(', ')}, got ${JSON.stringify(bad)}`); return undefined; }
  return value as T[];
};

export { enumArrayAt };
