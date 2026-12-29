/* @layer renderer-hud @kind hook */
import { useEffect } from 'react';
import { useTouchProfileActive } from '@app/input/touch-pad/useTouchProfileActive';
import { useTouchControlsStore } from '@app/stores/touch-controls-store';

const useCoversTouch = (open: boolean): void => {
  const setCovered = useTouchControlsStore((s) => s.setCovered);
  const isTouch = useTouchProfileActive();

  useEffect(() => {
    setCovered(open && isTouch);
    return () => setCovered(false);
  }, [isTouch, open, setCovered]);
};

export { useCoversTouch };
