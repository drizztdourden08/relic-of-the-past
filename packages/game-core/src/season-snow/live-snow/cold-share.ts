/* @layer bridge-wasm @kind logic */
import { gameTime } from '../../game-time';
import { HOURS } from '../../shadow-casting/day-cycle/day-cycle.constants';
import { seasonAt } from '../../seasons/season-calendar';
import { seasonGate } from '../../seasons/season-gate';
import type { SeasonSetting } from '../../seasons/season-calendar';
import { softStep } from '../snow-land/soft-step';
import { COLD } from './live-snow.constants';

const coldShare = (setting: SeasonSetting): number => softStep(COLD.from, COLD.to, seasonAt(seasonGate.shown(setting), gameTime.hours() / HOURS).winter);

export { coldShare };
