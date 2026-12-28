/* @layer renderer-widgets @kind hook */
import { useLayoutEffect, useState } from 'react';
import { elapsedMs, useTimerStore } from '@app/stores/timer-store';
import { formatTimer } from './format-timer';

const readTimer = (): string => formatTimer(elapsedMs(useTimerStore.getState(), performance.now()));

const useTimerReading = (): string => {
  const accumulatedMs = useTimerStore((s) => s.accumulatedMs);
  const running = useTimerStore((s) => s.startedAt !== null);
  const [reading, setReading] = useState(readTimer);

  useLayoutEffect(() => {
    if (!running) return undefined;
    let frame = 0;
    const tick = (): void => {
      setReading(readTimer());
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [running]);

  return running ? reading : formatTimer(accumulatedMs);
};

export { useTimerReading };
