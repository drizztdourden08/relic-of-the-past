/* @layer renderer-lib @kind logic */
import { activeRace } from './active-race';
import { CHECKS_WIDGET } from './race-widgets.constants';

const raceShowsChecks = (): boolean => activeRace()?.widgets.includes(CHECKS_WIDGET) !== false;

export { raceShowsChecks };
