/* @layer renderer-components @kind hook */
import { useEffect } from 'react';
import { stepWind } from './step-wind';

const useWindLoop = (status: string, isWanted: boolean): void => {
  useEffect(() => {
    if (status !== 'running' || !isWanted) return;
    let frame = 0;
    const loop = (time: number): void => {
      stepWind(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [status, isWanted]);
};

export { useWindLoop };
