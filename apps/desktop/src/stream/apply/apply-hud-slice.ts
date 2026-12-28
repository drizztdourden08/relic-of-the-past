/* @layer renderer-app @kind logic */
import type { ControlSchemeId } from '@rotp/features';
import type { StreamSlices } from '@rotp/stream-views';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';

const applyHudSlice = ({ values, layout }: StreamSlices['hud']): void => {
  const { game, countdown, controls, extraArmorPct } = values;
  useHudLayoutStore.getState().setLayout(layout);
  useGameUIStore.setState(game);
  useHudCountdownStore.setState({ track: countdown });
  useControlSchemeStore.setState({ ...controls, scheme: controls.scheme as ControlSchemeId });
  useFedCoreStore.getState().take({ extraArmorPct });
};

export { applyHudSlice };
