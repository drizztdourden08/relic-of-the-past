/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import type { FieldSite } from './validate-fields.type';

const wholeNumbersAt = (raw: unknown, { path, ctx: { issues } }: FieldSite): number[] | undefined => {
  if (!Array.isArray(raw) || raw.length === 0) { issues.push({ path, message: ISSUE.filledList('1, 2') }); return undefined; }
  return raw.flatMap((value: unknown, i) => {
    if (typeof value === 'number' && Number.isInteger(value)) {
      if (raw.indexOf(value) < i) issues.push({ path: `${path}[${i}]`, message: ISSUE.usedTwice(String(value)) });
      return [value];
    }
    issues.push({ path: `${path}[${i}]`, message: ISSUE.wholeNumber(value) });
    return [];
  });
};

export { wholeNumbersAt };
