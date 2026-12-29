/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { COUNTDOWN_TICK_MS, MS_PER_SECOND } from '../RaceStart.constants';

const secondsUntil = (startsAt: number): number => Math.max(0, Math.ceil((startsAt - Date.now()) / MS_PER_SECOND));

const useSecondsUntil = (startsAt: number): number => {
  const [seconds, setSeconds] = useState(() => secondsUntil(startsAt));
  useEffect(() => {
    const timer = setInterval(() => setSeconds(secondsUntil(startsAt)), COUNTDOWN_TICK_MS);
    return () => clearInterval(timer);
  }, [startsAt]);
  return seconds;
};

export { useSecondsUntil };
