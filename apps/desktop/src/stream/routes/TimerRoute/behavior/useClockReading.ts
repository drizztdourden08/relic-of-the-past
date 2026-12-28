/* @layer renderer-app @kind hook */
import { useLayoutEffect, useState } from 'react';
import { formatTimer } from '@app/views/TimerWidget/behavior/format-timer';
import type { TimerSlice } from '../TimerRoute.type';

const readingOf = ({ elapsedMs, readAt }: TimerSlice): string => formatTimer(elapsedMs + Math.max(0, Date.now() - readAt));

const useClockReading = (timer: TimerSlice): string => {
  const [reading, setReading] = useState(() => readingOf(timer));

  useLayoutEffect(() => {
    if (!timer.running) return undefined;
    const state = { frame: 0 };
    const tick = (): void => {
      setReading(readingOf(timer));
      state.frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(state.frame);
  }, [timer]);

  return timer.running ? reading : formatTimer(timer.elapsedMs);
};

export { useClockReading };
