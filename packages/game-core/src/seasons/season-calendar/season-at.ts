/* @layer bridge-wasm @kind logic */
import { shareOfSeason } from './share-of-season';
import { MIDDLE, SEASON_DAYS, YEAR } from './season-calendar.constants';
import type { Season, SeasonName, SeasonSetting } from './season-calendar.type';

const standing = (name: SeasonName): Season => ({ name, way: MIDDLE, autumn: Number(name === 'autumn'), winter: Number(name === 'winter'), spring: Number(name === 'spring') });

const seasonAt = (setting: SeasonSetting, days: number): Season => {
  if (setting === 'off') return standing('summer');
  if (setting !== 'changing') return standing(setting);
  const year = SEASON_DAYS * YEAR.length, day = ((days % year) + year) % year, turn = Math.floor(day / SEASON_DAYS);
  return {
    name: YEAR[turn] ?? 'summer', way: day / SEASON_DAYS - turn,
    autumn: shareOfSeason('autumn', day), winter: shareOfSeason('winter', day), spring: shareOfSeason('spring', day),
  };
};

export { seasonAt };
