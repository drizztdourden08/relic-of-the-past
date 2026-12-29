/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import type { SettingShares } from '../setting-field.type';

/** One part, each as often as its share. Shares that do not make 100 count in proportion. */
const drawShare = (rng: Rng, shares: SettingShares): string | undefined => {
  const parts = Object.entries(shares).filter(([, share]) => share > 0);
  const total = parts.reduce((sum, [, share]) => sum + share, 0);
  let left = total === 0 ? 0 : rng.int(total);
  for (const [part, share] of parts) {
    if (left < share) return part;
    left -= share;
  }
  return undefined;
};

export { drawShare };
