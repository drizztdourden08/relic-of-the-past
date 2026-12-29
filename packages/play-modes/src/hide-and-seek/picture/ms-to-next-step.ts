/* @layer package @kind logic */
import { SECOND_MS } from '../clock/clock.constants';
import type { HideRules } from '../rules/hide-rules.type';
import { stepAt } from './step-at';

const msToNextStep = (rules: Pick<HideRules, 'picture'>, sinceMs: number): number | null => {
  const { everySeconds, sizes } = rules.picture;
  const step = stepAt(rules, sinceMs);
  return step >= sizes.length ? null : step * everySeconds * SECOND_MS - Math.max(0, sinceMs);
};

export { msToNextStep };
