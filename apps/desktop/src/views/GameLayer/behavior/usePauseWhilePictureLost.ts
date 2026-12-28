/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { getInputManager } from '../../../game';

const usePauseWhilePictureLost = (isPictureLost: boolean): void => {
  useEffect(() => {
    const manager = getInputManager();
    if (!isPictureLost || manager.isPaused()) return;
    manager.togglePause();
    return () => {
      if (manager.isPaused()) manager.togglePause();
    };
  }, [isPictureLost]);
};

export { usePauseWhilePictureLost };
