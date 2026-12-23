/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import type { InputManager } from './input-manager';

const releaseKeysOnBlur = (m: InputManager): void => {
  if (liveSettingsNow()?.inputWhileUnfocused !== true) return;
  for (const code of m.allPressedKeys) {
    m.functionActions.handleKeyUp(code);
  }
  m.allPressedKeys.clear();
  for (const key of m.keyStates.keys()) {
    m.keyStates.set(key, false);
  }
};

export { releaseKeysOnBlur };
