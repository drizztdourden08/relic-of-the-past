/* @layer renderer-app @kind logic */
import type { ControlSchemeId } from '@rotp/features';
import type { HudSlice } from '@rotp/stream-views';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useDayClockStore } from '@app/stores/day-clock-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { applyWhenNew } from './apply-when-new';

const applyHudSlice = ({ values, layout }: HudSlice): void => {
  const { game, countdown, dayHour, controls, extraArmorPct } = values;
  const { family, controllerKind, scheme, ...assigned } = controls;
  useFedCoreStore.getState().take({ extraArmorPct, family, controllerKind });
  applyWhenNew('layout', layout, () => useHudLayoutStore.getState().setLayout(layout));
  applyWhenNew('controls', controls, () => useControlSchemeStore.setState({ ...assigned, scheme: scheme as ControlSchemeId }));
  useGameUIStore.setState(game);
  useDayClockStore.setState({ hour: dayHour });
  useHudCountdownStore.setState({ track: countdown });
};

export { applyHudSlice };
