/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';
import { stepAt } from './step-at';

const SECOND_MS = 1000;

const msToNextStep = (rules: Pick<HideRules, 'picture'>, sinceMs: number): number | null => {
  const { everySeconds, sizes } = rules.picture;
  const step = stepAt(rules, sinceMs);
  return step >= sizes.length ? null : step * everySeconds * SECOND_MS - Math.max(0, sinceMs);
};

export { msToNextStep };
