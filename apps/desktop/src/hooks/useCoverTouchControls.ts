/* @layer renderer-lib @kind hook */
import { useEffect } from 'react';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';

const useCoverTouchControls = (isCovering: boolean): void => {
  const setCovered = useTouchControlsStore((s) => s.setCovered);
  useEffect(() => {
    if (!isCovering) return undefined;
    setCovered(true);
    return () => setCovered(false);
  }, [isCovering, setCovered]);
};

export { useCoverTouchControls };
