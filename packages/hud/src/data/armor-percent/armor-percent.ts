/* @layer shared-hud @kind logic */
import { FULL_PCT, MAIL_REDUCTION_PCT } from './armor-percent.constants';

const withinPct = (value: number): number => Math.min(FULL_PCT, Math.max(0, value));

const mailReduction = (mailTier: number): number => {
  const tier = Math.min(Math.max(Math.trunc(mailTier), 0), MAIL_REDUCTION_PCT.length - 1);
  return MAIL_REDUCTION_PCT[tier] ?? 0;
};

const armorPercent = (mailTier: number, extraPct = 0): number => {
  const taken = (FULL_PCT - mailReduction(mailTier)) * (FULL_PCT - withinPct(extraPct)) / FULL_PCT;
  return withinPct(FULL_PCT - taken);
};

export { armorPercent };
