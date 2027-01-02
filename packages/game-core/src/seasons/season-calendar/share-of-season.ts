/* @layer bridge-wasm @kind logic */
import { CHANGE_DAYS, YEAR } from './season-calendar.constants';
import type { SeasonName } from './season-calendar.type';
import { softStep } from './soft-step';

const shareOfSeason = (name: SeasonName, day: number, length: number): number => {
  const year = length * YEAR.length, start = YEAR.indexOf(name) * length, change = Math.min(CHANGE_DAYS, length / 2);
  return Math.max(...[-year, 0, year].map((shift) => {
    const since = day + shift - start;
    return softStep(since / change + 0.5) * softStep((length - since) / change + 0.5);
  }));
};

export { shareOfSeason };
