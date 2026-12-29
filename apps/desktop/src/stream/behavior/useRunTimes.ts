/* @layer renderer-app @kind hook */
import { useLayoutEffect, useState } from 'react';
import { formatRunTime } from '@rotp/run-record';
import { timesAt } from '@rotp/stream-views';
import type { TimerSlice } from '@rotp/stream-views';
import { holdLine } from '../feed/hold-line';
import type { RunTimes } from '../stream.type';

const readingOf = (timer: TimerSlice): RunTimes => {
  const { realMs, gameMs } = timesAt(timer, holdLine.momentNow());
  return { real: formatRunTime(realMs), game: formatRunTime(gameMs) };
};

const useRunTimes = (timer: TimerSlice): RunTimes => {
  const [times, setTimes] = useState(() => readingOf(timer));

  useLayoutEffect(() => {
    const state = { frame: 0 };
    const tick = (): void => {
      const next = readingOf(timer);
      setTimes((last) => (last.real === next.real && last.game === next.game ? last : next));
      if (timer.realRuns || timer.gameRuns) state.frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(state.frame);
  }, [timer]);

  return times;
};

export { useRunTimes };
