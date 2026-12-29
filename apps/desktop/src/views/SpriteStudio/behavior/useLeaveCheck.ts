/* @layer renderer-hooks @kind hook */
import { useCallback, useRef } from 'react';
import type { MayLeave } from './open-drawing.type';

const useLeaveCheck = () => {
  const held = useRef<MayLeave | null>(null);

  const holdDrawing = useCallback((mayLeave: MayLeave | null) => { held.current = mayLeave; }, []);

  const whenLeft = useCallback((leave: () => void) => {
    const mayLeave = held.current;
    if (!mayLeave) {
      leave();
      return;
    }
    void mayLeave().then((leaving) => { if (leaving) leave(); });
  }, []);

  return { holdDrawing, whenLeft };
};

export { useLeaveCheck };
