/* @layer renderer-hud @kind hook */
import { useGameUIStore } from '../stores/game-ui-store';
import { useHudSettingsStore } from '../stores/hud-settings-store';
import { getSpritesBase } from '@rotp/game-data';
import type { HudConfig, HudData, UseHudResult } from './hooks.type';

const useHud = (scale: number): UseHudResult => {
  const hud = useGameUIStore((s) => s.hud);
  const items = useGameUIStore((s) => s.inventory.items);
  const bottles = useGameUIStore((s) => s.inventory.bottles);
  const separateBottles = useHudSettingsStore((s) => s.separateBottles);
  const spritesBase = getSpritesBase();

  const data: HudData = {
    healthCurrent: hud.healthCurrent,
    healthCapacity: hud.healthCapacity,
    magicPower: hud.magicPower,
    halfMagic: hud.halfMagic,
    rupees: hud.rupees,
    bombs: hud.bombs,
    arrows: hud.arrows,
    keys: hud.keys,
    equippedY: hud.equippedY,
    items,
    bottles,
    separateBottles,
    maxRupees: hud.maxRupees,
    walletUpgrades: hud.walletUpgrades,
    holding: hud.holding,
    maxBombs: hud.maxBombs,
    maxArrows: hud.maxArrows,
  };

  const config: HudConfig = { scale, spritesBase };
  const spriteUrl = (filename: string) => `${spritesBase}${filename}.png`;

  return { data, config, spriteUrl };
};

export { useHud };
