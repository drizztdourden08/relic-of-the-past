/* @layer shared-run @kind logic */
import { MINUTES_PER_HOUR, MS_PER_SECOND, SECONDS_PER_MINUTE, TENTH_MS, TENTHS_PER_SECOND } from './clock.constants';

const two = (value: number): string => String(value).padStart(2, '0');

const formatRunTime = (ms: number): string => {
  const tenths = Math.floor(Math.max(0, ms) / TENTH_MS);
  const totalSeconds = Math.floor((tenths * TENTH_MS) / MS_PER_SECOND);
  const totalMinutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const tail = `${two(totalSeconds % SECONDS_PER_MINUTE)}.${tenths % TENTHS_PER_SECOND}`;
  if (hours === 0) return `${totalMinutes}:${tail}`;
  return `${hours}:${two(totalMinutes % MINUTES_PER_HOUR)}:${tail}`;
};

export { formatRunTime };
