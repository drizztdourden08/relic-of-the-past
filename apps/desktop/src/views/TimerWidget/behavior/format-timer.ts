/* @layer renderer-widgets @kind logic */
import { MINUTES_PER_HOUR, MS_PER_TENTH, SECONDS_PER_MINUTE, TENTHS_PER_SECOND } from '../TimerWidget.constants';

const twoDigits = (value: number): string => String(value).padStart(2, '0');

const formatTimer = (ms: number): string => {
  const tenths = Math.floor(Math.max(0, ms) / MS_PER_TENTH);
  const seconds = Math.floor(tenths / TENTHS_PER_SECOND);
  const minutes = Math.floor(seconds / SECONDS_PER_MINUTE);
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  return `${hours}:${twoDigits(minutes % MINUTES_PER_HOUR)}:${twoDigits(seconds % SECONDS_PER_MINUTE)}.${tenths % TENTHS_PER_SECOND}`;
};

export { formatTimer };
