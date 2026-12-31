/* @layer bridge-wasm @kind logic */
import { CHANGE_DAYS, SEASON_DAYS, YEAR } from './season-calendar.constants';
import type { SeasonName } from './season-calendar.type';

const softStep = (value: number): number => {
  const part = Math.min(1, Math.max(0, value));
  return part * part * (3 - 2 * part);
};

const shareOfSeason = (name: SeasonName, day: number): number => {
  const year = SEASON_DAYS * YEAR.length, start = YEAR.indexOf(name) * SEASON_DAYS;
  return Math.max(...[-year, 0, year].map((shift) => {
    const since = day + shift - start;
    return softStep(since / CHANGE_DAYS + 0.5) * softStep((SEASON_DAYS - since) / CHANGE_DAYS + 0.5);
  }));
};

export { shareOfSeason };
