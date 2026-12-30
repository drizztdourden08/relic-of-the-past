/* @layer renderer-hud @kind hook */
import { useMemo } from 'react';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import { useExtraArmorPct } from './useExtraArmorPct';
import { useHud } from '../../../hooks/useHud';
import { HEALTH_PER_HEART, SILVER_ARROW_TIER } from '../HudLayoutView.constants';
import type { VitalsContent } from '../HudLayoutView.type';

const useVitalsContent = (scale: number): VitalsContent => {
  const { data, config } = useHud(scale);
  const armor = useGameUIStore((s) => s.equipment.armor);
  const extraArmorPct = useExtraArmorPct();
  const hasMagic = useGameUIStore((s) => s.magicKnown);
  const { heartMode, showMaxInYellow } = useHudSettingsStore();
  const { spritesBase } = config;

  return useMemo(() => ({
    vitals: {
      healthCurrent: data.healthCurrent,
      healthCapacity: data.healthCapacity,
      heartMode,
      armor,
      extraArmorPct,
      magic: data.magicPower,
      halfMagic: data.halfMagic,
      hasMagic,
      bombs: data.bombs,
      maxBombs: data.maxBombs,
      arrows: data.arrows,
      maxArrows: data.maxArrows,
      keys: data.keys,
      hasSilverArrows: (data.items[0] ?? 0) >= SILVER_ARROW_TIER,
      rupees: data.rupees,
      maxRupees: data.maxRupees,
      walletUpgrades: data.walletUpgrades,
      holding: data.holding,
      showMaxInYellow,
    },
    hearts: Math.floor(data.healthCapacity / HEALTH_PER_HEART),
    spritesBase,
  }), [armor, data, extraArmorPct, hasMagic, heartMode, showMaxInYellow, spritesBase]);
};

export { useVitalsContent };
