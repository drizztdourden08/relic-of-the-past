/* @layer bridge-wasm @kind constants */
import type { SeasonName } from './season-calendar.type';

const YEAR: readonly SeasonName[] = ['summer', 'autumn', 'winter', 'spring'];
const SEASON_DAYS = 5;
const CHANGE_DAYS = 1;
const MIDDLE = 0.5;

export { CHANGE_DAYS, MIDDLE, SEASON_DAYS, YEAR };
