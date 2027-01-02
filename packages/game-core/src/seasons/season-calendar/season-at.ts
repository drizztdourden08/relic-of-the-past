/* @layer bridge-wasm @kind logic */
import { shareOfSeason } from './share-of-season';
import { MIDDLE, YEAR } from './season-calendar.constants';
import type { Season, SeasonName, SeasonSetting } from './season-calendar.type';
import { seasonDays } from './season-days';

const standing = (name: SeasonName): Season => ({ name, way: MIDDLE, autumn: Number(name === 'autumn'), winter: Number(name === 'winter'), spring: Number(name === 'spring') });

const seasonAt = (setting: SeasonSetting, days: number): Season => {
  if (setting === 'off') return standing('summer');
  if (setting !== 'changing') return standing(setting);
  const length = seasonDays(), year = length * YEAR.length, day = ((days % year) + year) % year, turn = Math.floor(day / length);
  return {
    name: YEAR[turn] ?? 'summer', way: day / length - turn,
    autumn: shareOfSeason('autumn', day, length), winter: shareOfSeason('winter', day, length), spring: shareOfSeason('spring', day, length),
  };
};

export { seasonAt };
