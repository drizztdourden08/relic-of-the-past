/* @layer bridge-wasm @kind logic */
import { windDice } from './wind-dice';

const bellDice = (seed: number, hour: number, turn: number): number =>
  Math.sqrt(-2 * Math.log(windDice(seed, hour, turn))) * Math.cos(2 * Math.PI * windDice(seed, hour, turn + 1));

export { bellDice };
