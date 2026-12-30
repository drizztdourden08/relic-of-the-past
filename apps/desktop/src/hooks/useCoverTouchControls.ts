/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';

const useCoverTouchControls = (isCovering = true): void => {
  const addCover = useTouchControlsStore((s) => s.addCover);
  useEffect(() => (isCovering ? addCover() : undefined), [addCover, isCovering]);
};

export { useCoverTouchControls };
