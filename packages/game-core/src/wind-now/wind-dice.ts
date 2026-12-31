/* @layer bridge-wasm @kind logic */
import { placeDice } from '../seasons/season-land/place-dice';
import { HALF_STEP } from './wind-now.constants';

const windDice = (seed: number, hour: number, turn: number): number => placeDice(hour, seed, turn) + HALF_STEP;

export { windDice };
