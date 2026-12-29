/* @layer renderer-lib @kind logic */
import type { PauseOverlay } from '@rotp/stream-views';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { MANUAL_PAUSE } from '../stream-feed.constants';

const pauseNow = (): PauseOverlay => {
  const { isPaused, controllerName } = getInputManager().pauseManager;
  if (!isPaused) return 'none';
  return controllerName === '' || controllerName === MANUAL_PAUSE ? 'manual' : 'controller';
};

export { pauseNow };
