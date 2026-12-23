/* @layer shared-game @kind logic */
import { WALK_SPEEDS } from './walk-speed.constants';

const walkSpeedMode = (speed: number): number => Math.max(0, WALK_SPEEDS.indexOf(speed));

export { walkSpeedMode };
