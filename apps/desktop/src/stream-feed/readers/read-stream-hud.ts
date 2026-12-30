/* @layer renderer-lib @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { cheatCategoryAllowed, getExtraArmorPct, isCoreReady } from '@app/game';
import { declaredControllerKind } from '@app/hud/controller-kind';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { declaredDeviceFamily } from '@app/views/HudLayoutView/behavior/declared-family';
import { gameUIStateNow } from './game-ui-state-now';

const extraArmor = (): number => (isCoreReady() && cheatCategoryAllowed('combat') ? getExtraArmorPct() : 0);

const readStreamHud = (): StreamSlices['hud'] => {
  const { scheme, bindings, assignments } = useControlSchemeStore.getState();
  return {
    values: {
      game: gameUIStateNow(),
      countdown: useHudCountdownStore.getState().track,
      dayHour: useDayClockStore.getState().hour,
      controls: { scheme, bindings, assignments, family: declaredDeviceFamily(), controllerKind: declaredControllerKind() },
      extraArmorPct: extraArmor(),
    },
    layout: useHudLayoutStore.getState().layout,
  };
};

export { readStreamHud };
