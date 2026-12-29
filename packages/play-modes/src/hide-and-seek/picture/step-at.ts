/* @layer package @kind logic */
import { SECOND_MS } from '../clock/clock.constants';
import type { HideRules } from '../rules/hide-rules.type';

const stepAt = ({ picture: { everySeconds, sizes } }: Pick<HideRules, 'picture'>, sinceMs: number): number => (
  Math.min(Math.floor(Math.max(0, sinceMs) / (everySeconds * SECOND_MS)) + 1, sizes.length)
);

export { stepAt };
