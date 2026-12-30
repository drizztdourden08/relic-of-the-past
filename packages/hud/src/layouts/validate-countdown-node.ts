/* @layer shared-hud @kind logic */
import { ISSUE } from './issue-texts';
import { checkKeys } from './validate-box';
import { COUNTDOWN_VARIANTS } from './validate-countdown-node.constants';
import type { Issues } from './validate-box';
import type { HudCountdownSpec, HudCountdownVariantChoice } from '../types/hud-countdown';

const isVariantChoice = (value: unknown): value is HudCountdownVariantChoice =>
  typeof value === 'string' && (COUNTDOWN_VARIANTS as readonly string[]).includes(value);

const countdownSpec = (value: Record<string, unknown>, path: string, issues: Issues): HudCountdownSpec | null => {
  checkKeys(value, ['type', 'variant', 'bare'], path, issues);
  const bare = value.bare === true ? { bare: true } : {};
  if (value.variant === undefined) return { type: 'countdown', ...bare };
  if (!isVariantChoice(value.variant)) {
    issues.push({ path: `${path}.variant`, message: ISSUE.oneOfGot(COUNTDOWN_VARIANTS, value.variant) });
    return null;
  }
  return { type: 'countdown', variant: value.variant, ...bare };
};

export { countdownSpec };
