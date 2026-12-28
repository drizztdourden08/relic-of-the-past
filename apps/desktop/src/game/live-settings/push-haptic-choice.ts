/* @layer bridge-wasm @kind logic */
import type { GameSettings } from '@rotp/features';
import { updateHapticBridgeSettings, updateHapticsProfileEnabled } from '@rotp/input-mapping';

const pushHapticChoice = (settings: GameSettings): void => {
  updateHapticBridgeSettings(settings.haptics);
  updateHapticsProfileEnabled(settings.hapticsEnabled);
};

export { pushHapticChoice };
