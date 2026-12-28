/* @layer renderer-lib @kind logic */
import { hudDataScope, hudOwnedScope } from '@rotp/hud';
import type { HudVitalsSource } from '@rotp/hud';
import type { GameUIState } from '@rotp/game-data';
import type { StreamSlices } from '@rotp/stream-views';
import { cheatCategoryAllowed, getExtraArmorPct, isCoreReady } from '@app/game';
import { slotScope } from '@app/hud/slot-scope';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { SILVER_ARROW_TIER } from '../stream-feed.constants';

const extraArmor = (): number => (isCoreReady() && cheatCategoryAllowed('combat') ? getExtraArmorPct() : 0);

const vitalsOf = ({ hud, inventory, equipment }: GameUIState): HudVitalsSource => ({
  healthCurrent: hud.healthCurrent,
  healthCapacity: hud.healthCapacity,
  magic: hud.magicPower,
  halfMagic: hud.halfMagic,
  armor: equipment.armor,
  extraArmorPct: extraArmor(),
  arrows: hud.arrows,
  maxArrows: hud.maxArrows,
  bombs: hud.bombs,
  maxBombs: hud.maxBombs,
  keys: hud.keys,
  rupees: hud.rupees,
  maxRupees: hud.maxRupees,
  hasSilverArrows: (inventory.items[0] ?? 0) >= SILVER_ARROW_TIER,
});

const ownedOf = ({ inventory, equipment, dungeonProgress }: GameUIState): Record<string, number> => {
  const { boots, flippers, gloves, moonPearl } = equipment;
  return hudOwnedScope({
    items: inventory.items,
    bottles: inventory.bottles,
    gear: { boots, flippers, gloves, moonPearl },
    pendants: dungeonProgress.pendants,
    crystals: dungeonProgress.crystals,
  });
};

const readStreamHud = (): StreamSlices['hud'] => {
  const ui = useGameUIStore.getState();
  const { bindings, assignments } = useControlSchemeStore.getState();
  const { track } = useHudCountdownStore.getState();
  const slots = bindings?.slots ?? [];
  const { items, bottles } = ui.inventory;
  const countdown = { active: track.running, seconds: track.remaining, frames: ui.countdown.frames };
  const held = slotScope({ slots, assignments, items, bottles, counts: { arrows: ui.hud.arrows, bombs: ui.hud.bombs } });
  return {
    values: { ...hudDataScope(vitalsOf(ui), slots.length, countdown, true), ...ownedOf(ui), ...held },
    layout: useHudLayoutStore.getState().layout,
  };
};

export { readStreamHud };
