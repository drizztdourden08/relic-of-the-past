/* @layer renderer-lib @kind logic */
import { DEVICE_POLL_MS } from '@rotp/input-mapping';
import { defaultInputProfile } from '../touch-pad/default-input-profile';
import type { InputManager } from './input-manager';
import { loadCalibrations } from './load-calibrations';
import { subscribeControllers } from './subscribe-controllers';

const startInput = (m: InputManager): void => {
  if (m.running) return;
  m.running = true;

  if (!m.activeProfile) {
    m.setProfile(defaultInputProfile());
  }

  if (!m.calibrationLoaded) {
    m.calibrationLoaded = true;
    loadCalibrations();
  }

  window.addEventListener('keydown', m.onKeyDown);
  window.addEventListener('keyup', m.onKeyUp);
  window.addEventListener('blur', m.onWindowBlur);
  document.documentElement.addEventListener('keydown', m.guardEmscriptenKeys);
  document.documentElement.addEventListener('keypress', m.guardEmscriptenKeys);

  subscribeControllers(m);

  m.refreshDevices();
  m.devicePollId = setInterval(() => {
    m.refreshDevices();
    if (m.pauseManager.isPaused) m.resumeIfControllerPresent();
  }, DEVICE_POLL_MS);
  m.pollLoop();
};

export { startInput };
