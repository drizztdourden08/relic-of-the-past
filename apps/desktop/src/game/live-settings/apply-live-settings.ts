/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { getModule, keepOwnedGear, liveSettingsState } from '@rotp/game-core';
import { sendSettingsToCore } from './send-settings-to-core';

const applyLiveSettings = (settings: GameSettings): void => {
  const mod = getModule();
  if (!mod) return;
  keepOwnedGear(liveSettingsState.settings, settings);
  liveSettingsState.settings = settings;
  sendSettingsToCore(mod, settings);
};

export { applyLiveSettings };
