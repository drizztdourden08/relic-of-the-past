/* @layer renderer-app @kind types */
import type { GameUIState } from '@rotp/game-data';
import type { useControlSchemeStore } from '@app/stores/control-scheme-store';
import type { useHudCountdownStore } from '@app/stores/hud-countdown-store';
import type { useHudSettingsStore } from '@app/stores/hud-settings-store';

interface HudStorePatch {
  game?: GameUIState;
  settings?: Partial<ReturnType<typeof useHudSettingsStore.getState>>;
  countdown?: Partial<ReturnType<typeof useHudCountdownStore.getState>>;
  controls?: Partial<ReturnType<typeof useControlSchemeStore.getState>>;
}

export type { HudStorePatch };
