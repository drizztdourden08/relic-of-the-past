/* @layer bridge-wasm @kind logic */
import { getModule, liveSettingsState } from '@rotp/game-core';
import { useSpriteAvailabilityStore } from '../../stores/sprite-availability-store';
import { sendSettingsToCore } from './send-settings-to-core';

useSpriteAvailabilityStore.subscribe(({ available }, before) => {
  const mod = getModule();
  const { settings } = liveSettingsState;
  if (available !== before.available && mod && settings) sendSettingsToCore(mod, settings);
});
