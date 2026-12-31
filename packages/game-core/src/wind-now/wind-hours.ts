/* @layer bridge-wasm @kind logic */
import { HOURS_A_DAY, MS_A_MINUTE } from './wind-now.constants';

const windHours = (now: number, dayMinutes: number): number => now / (dayMinutes * MS_A_MINUTE / HOURS_A_DAY);

export { windHours };
