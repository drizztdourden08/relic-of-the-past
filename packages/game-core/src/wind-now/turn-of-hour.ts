/* @layer bridge-wasm @kind logic */
import { bellDice } from './bell-dice';
import { DICE, HALF_TURN, TURN_SPREAD } from './wind-now.constants';

const turnOfHour = (seed: number, hour: number): number => Math.max(-HALF_TURN, Math.min(HALF_TURN, bellDice(seed, hour, DICE.turn) * TURN_SPREAD));

export { turnOfHour };
