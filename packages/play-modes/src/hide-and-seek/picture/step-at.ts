/* @layer package @kind logic */
import type { HideRules } from '../rules/hide-rules.type';

const SECOND_MS = 1000;

const stepAt = ({ picture: { everySeconds, sizes } }: Pick<HideRules, 'picture'>, sinceMs: number): number => (
  Math.min(Math.floor(Math.max(0, sinceMs) / (everySeconds * SECOND_MS)) + 1, sizes.length)
);

export { stepAt };
