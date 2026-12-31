/* @layer bridge-wasm @kind logic */
import { LYING, SEASON_DAYS, YEAR } from './season-calendar.constants';
import type { SeasonName, SeasonSetting } from './season-calendar.type';
import { softStep } from './soft-step';

const lyingFrom = (name: SeasonName, day: number): number => {
  const year = SEASON_DAYS * YEAR.length, start = YEAR.indexOf(name) * SEASON_DAYS;
  return Math.max(...[-year, 0, year].map((shift) => {
    const since = day + shift - start;
    return softStep((since - LYING.from) / LYING.gathering) * softStep((LYING.until - since) / LYING.going);
  }));
};

const lyingAt = (setting: SeasonSetting, days: number): number => {
  if (setting !== 'changing') return setting === 'autumn' || setting === 'spring' ? 1 : 0;
  const year = SEASON_DAYS * YEAR.length, day = ((days % year) + year) % year;
  return Math.max(lyingFrom('autumn', day), lyingFrom('spring', day));
};

export { lyingAt };
