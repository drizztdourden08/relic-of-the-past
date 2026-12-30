/* @layer bridge-wasm @kind logic */
import { DUSK_HOURS, HOURS } from './day-cycle.constants';

const nightShare = (hour: number): number => {
  const { darkFrom, darkUntil, change } = DUSK_HOURS;
  const sinceNight = (hour - (darkFrom - change) + HOURS) % HOURS, length = (darkUntil + change - (darkFrom - change) + HOURS) % HOURS;
  if (sinceNight >= length) return 0;
  return Math.min(1, sinceNight / change, (length - sinceNight) / change);
};

export { nightShare };
