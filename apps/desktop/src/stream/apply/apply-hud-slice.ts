/* @layer renderer-app @kind logic */
import type { StreamSlices } from '@rotp/stream-views';
import { useControlSchemeStore } from '@app/stores/control-scheme-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import { useHudLayoutStore } from '@app/stores/hud-layout-store';
import { useHudSettingsStore } from '@app/stores/hud-settings-store';
import type { HudStorePatch } from './hud-store-patch.type';

const applyHudSlice = ({ values, layout }: StreamSlices['hud']): void => {
  const { game, settings, countdown, controls } = values as unknown as HudStorePatch;
  useHudLayoutStore.getState().setLayout(layout);
  if (game) useGameUIStore.setState(game);
  if (settings) useHudSettingsStore.setState(settings);
  if (countdown) useHudCountdownStore.setState(countdown);
  if (controls) useControlSchemeStore.setState(controls);
};

export { applyHudSlice };
