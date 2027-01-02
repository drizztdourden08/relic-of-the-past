/* @layer bridge-wasm @kind logic */
import { LYING, YEAR } from './season-calendar.constants';
import type { SeasonName, SeasonSetting } from './season-calendar.type';
import { seasonDays } from './season-days';
import { softStep } from './soft-step';

const lyingFrom = (name: SeasonName, day: number, length: number): number => {
  const year = length * YEAR.length, start = YEAR.indexOf(name) * length;
  return Math.max(...[-year, 0, year].map((shift) => {
    const since = day + shift - start;
    return softStep((since - LYING.from) / Math.min(LYING.gathering, length)) * softStep((length + LYING.stays - since) / LYING.going);
  }));
};

const lyingAt = (setting: SeasonSetting, days: number): number => {
  if (setting !== 'changing') return setting === 'autumn' || setting === 'spring' ? 1 : 0;
  const length = seasonDays(), year = length * YEAR.length, day = ((days % year) + year) % year;
  return Math.max(lyingFrom('autumn', day, length), lyingFrom('spring', day, length));
};

export { lyingAt };
