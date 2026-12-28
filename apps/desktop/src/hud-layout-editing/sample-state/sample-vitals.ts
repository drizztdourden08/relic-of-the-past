/* @layer renderer-components @kind logic */
import { SILVER_ARROW_TIER } from '../sample-state.constants';
import type { SampleVitals, SampleVitalsInput } from './sample-vitals.type';

const sampleVitals = (input: SampleVitalsInput): SampleVitals => {
  const { counters, armor, extraArmorPct, bowTier, heartMode, showMaxInYellow } = input;
  return {
    healthCurrent: counters.healthCurrent,
    healthCapacity: counters.healthCapacity,
    heartMode,
    armor,
    extraArmorPct,
    magic: counters.magicPower,
    halfMagic: counters.halfMagic,
    bombs: counters.bombs,
    maxBombs: counters.maxBombs,
    arrows: counters.arrows,
    maxArrows: counters.maxArrows,
    keys: counters.keys,
    hasSilverArrows: bowTier >= SILVER_ARROW_TIER,
    rupees: counters.rupees,
    maxRupees: counters.maxRupees,
    walletUpgrades: counters.walletUpgrades,
    showMaxInYellow,
  };
};

export { sampleVitals };
