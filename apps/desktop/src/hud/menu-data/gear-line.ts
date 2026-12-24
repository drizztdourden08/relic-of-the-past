/* @layer renderer-hud @kind logic */
import type { HudMenuEntry } from '@rotp/hud';
import { flag } from './flag';

const gearLine = (id: string, tiers: readonly HudMenuEntry[]): HudMenuEntry | null => {
  const owned = tiers.filter(({ numbers }) => numbers.owned === 1);
  const worn = tiers.find(({ numbers }) => numbers.owned === 1 && numbers.worn === 1);
  const shown = worn ?? owned.at(-1) ?? tiers[0];
  if (!shown) return null;
  return {
    id,
    texts: shown.texts,
    numbers: {
      ...shown.numbers, tier: worn?.numbers.tier ?? 0, tiers: owned.at(-1)?.numbers.tier ?? 0,
      owned: flag(owned.length > 0), worn: flag(Boolean(worn)),
    },
  };
};

export { gearLine };
