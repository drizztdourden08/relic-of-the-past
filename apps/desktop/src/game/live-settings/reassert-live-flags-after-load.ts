/* @layer bridge-wasm @kind logic */
import { DEFAULT_SETTINGS, getModule, liveSettingsState, restoreCheatRules } from '@rotp/game-core';
import { sendSettingsToCore } from './send-settings-to-core';

const reassertLiveFlagsAfterLoad = (): void => {
  const mod = getModule();
  if (mod) sendSettingsToCore(mod, liveSettingsState.settings ?? DEFAULT_SETTINGS);
  restoreCheatRules();
};

export { reassertLiveFlagsAfterLoad };
