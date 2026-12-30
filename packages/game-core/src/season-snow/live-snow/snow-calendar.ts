/* @layer bridge-wasm @kind logic */
import { HOURS } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { seasonAt } from '../../seasons/season-calendar';
import type { SeasonSetting, SeasonShares } from '../../seasons/season-calendar';
import { SEASON_DAYS } from '../../seasons/season-calendar/season-calendar.constants';
import { FIRST_FALL, GROWS_HOURS, MELTS_HOURS } from './live-snow.constants';

interface SnowDay {
  shares: SeasonShares;
  amount: number;
  firstFall: number;
  isNear: boolean;
}

const snowDay = (setting: SeasonSetting, hours: number): SnowDay => {
  const { name, way, ...shares } = seasonAt(setting, hours / HOURS), since = way * SEASON_DAYS * HOURS, isNear = shares.winter > 0;
  if (setting !== 'changing') return { shares, amount: shares.winter, firstFall: 0, isNear };
  if (name === 'winter') {
    const fades = Math.min(1, since / FIRST_FALL.grows, (GROWS_HOURS + FIRST_FALL.fades - since) / FIRST_FALL.fades);
    return { shares, amount: Math.min(1, since / GROWS_HOURS), firstFall: Math.max(0, fades), isNear };
  }
  return { shares, amount: name === 'spring' ? Math.max(0, 1 - since / MELTS_HOURS) : 0, firstFall: 0, isNear };
};

export { snowDay };
export type { SnowDay };
