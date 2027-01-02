/* @layer bridge-wasm @kind logic */
import { liveSettingsNow } from '../../live-settings/live-settings-now';
import { SEASON_DAYS } from './season-calendar.constants';

const seasonDays = (): number => Math.max(1, liveSettingsNow()?.seasonDays ?? SEASON_DAYS);

export { seasonDays };
