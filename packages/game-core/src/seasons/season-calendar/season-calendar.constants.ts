/* @layer bridge-wasm @kind constants */
import type { SeasonName } from './season-calendar.type';

const YEAR: readonly SeasonName[] = ['summer', 'autumn', 'winter', 'spring'];
const SEASON_DAYS = 5;
const CHANGE_DAYS = 1;
const MIDDLE = 0.5;
const LYING = { from: -0.2, gathering: 1.5, stays: 0.7, going: 0.8 } as const;

export { CHANGE_DAYS, LYING, MIDDLE, SEASON_DAYS, YEAR };
