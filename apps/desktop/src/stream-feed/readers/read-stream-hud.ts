/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { cheatCategoryAllowed, getExtraArmorPct, isCoreReady } from '@app/game';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';

const extraArmor = (): number => (isCoreReady() && cheatCategoryAllowed('combat') ? getExtraArmorPct() : 0);

const readStreamHud = (): StreamSlices['hud'] => {
  const { scheme, bindings, assignments } = useControlSchemeStore.getState();
  return {
    values: {
      game: useGameUIStore.getState(),
      countdown: useHudCountdownStore.getState().track,
      controls: { scheme, bindings, assignments },
      extraArmorPct: extraArmor(),
    },
    layout: useHudLayoutStore.getState().layout,
  };
};

export { readStreamHud };
