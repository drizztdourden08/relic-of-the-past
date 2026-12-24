/* @layer shared-hud @kind logic */
import { ISSUE } from '../issue-texts';
import type { Issues } from './validate-box.type';

const numberAt = (value: unknown, path: string, issues: Issues): number | undefined => {
  if (value === undefined) return undefined;
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    issues.push({ path, message: ISSUE.number(value) });
    return undefined;
  }
  return value;
};

export { numberAt };
