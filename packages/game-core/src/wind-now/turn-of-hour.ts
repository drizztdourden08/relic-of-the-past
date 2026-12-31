/* @layer bridge-wasm @kind logic */
import { bellDice } from './bell-dice';
import { HALF_TURN, TURN_DEGREES, TURNS } from './wind-now.constants';

const turnOfHour = (seed: number, hour: number): number => Math.max(-HALF_TURN, Math.min(HALF_TURN, bellDice(seed, hour, TURNS.turn) * TURN_DEGREES));

export { turnOfHour };
