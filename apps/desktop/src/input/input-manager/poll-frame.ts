/* @layer renderer-lib @kind logic */
import { routeInputFrame } from '../frame-router';
import type { InputManager } from './input-manager';
import { notifyQuietly } from '@rotp/input-mapping';
import { unfocusedInputAllowed } from './unfocused-input-allowed';
import { windowHasFocus } from './window-has-focus';

const publishStates = (m: InputManager): void => {
  if (m.stateListeners.size === 0) return;
  if (m.hidStatesDirty) {
    m.currentHidStates = new Map(m.currentHidStates);
    m.hidStatesDirty = false;
  }
  notifyQuietly(m.stateListeners, m.currentHidStates, m.allPressedKeys);
};

const pollFrame = (m: InputManager): void => {
  if (!m.running) return;

  const windowFocused = windowHasFocus();
  const gameInputLive = !m.inputSuppressed && (windowFocused || unfocusedInputAllowed());

  if (gameInputLive && !m.pauseManager.isPaused) {
    routeInputFrame(m);
  }

  if (windowFocused && m.rawDispatcher.hasListeners) {
    m.rawDispatcher.emitHidEvents(m.hidStates);
  }

  if (gameInputLive && m.functionActions.hasMappedGamepadButtons) {
    m.functionActions.checkGamepads(m.hidStates, m.allowed);
  }

  publishStates(m);

  m.animFrameId = requestAnimationFrame(m.pollLoop);
};

export { pollFrame };
