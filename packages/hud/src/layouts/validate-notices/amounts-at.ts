/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import { numberAt } from '../validate-box';
import type { Issues } from '../validate-box';

const amountsAt = <K extends string>(
  value: Record<string, unknown>, keys: readonly K[], path: string, issues: Issues,
): Partial<Record<K, number>> => {
  const amounts = keys.flatMap((key) => {
    const amount = numberAt(value[key], `${path}.${key}`, issues);
    if (amount === undefined) return [];
    if (amount < 0) issues.push({ path: `${path}.${key}`, message: ISSUE.atLeast(0, amount) });
    return [[key, amount] as const];
  });
  return Object.fromEntries(amounts) as Partial<Record<K, number>>;
};

export { amountsAt };
