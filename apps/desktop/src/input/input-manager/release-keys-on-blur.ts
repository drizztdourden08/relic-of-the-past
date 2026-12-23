/* @layer renderer-lib @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import type { InputManager } from './input-manager';

/**
 * An unfocused window receives no key-up, so a key held when focus leaves would
 * stay held for as long as input is still routed. Controller buttons keep their
 * state. Runs only with the setting on.
 */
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
