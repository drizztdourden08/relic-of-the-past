/* @layer renderer-lib @kind logic */
import { routeInputFrame } from '../frame-router';
import { isAutomationLaunch } from '@drizztdourden08/brock-react';
import type { InputManager } from './input-manager';
import { notifyQuietly } from '@rotp/input-mapping';
import { liveSettingsNow } from '@app/game/live-settings';

const windowHasFocus = (): boolean => document.hasFocus() || isAutomationLaunch();

const unfocusedInputAllowed = (): boolean => liveSettingsNow()?.inputWhileUnfocused === true;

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
  const gameInputLive = windowFocused || unfocusedInputAllowed();

  if (gameInputLive && !m.pauseManager.isPaused && !m.inputSuppressed) {
    routeInputFrame(m);
  }

  if (windowFocused && m.rawDispatcher.hasListeners) {
    m.rawDispatcher.emitHidEvents(m.hidStates);
  }

  if (gameInputLive && !m.inputSuppressed && m.functionActions.hasMappedGamepadButtons) {
    m.functionActions.checkGamepads(m.hidStates, m.allowed);
  }

  publishStates(m);

  m.animFrameId = requestAnimationFrame(m.pollLoop);
};

export { pollFrame };
