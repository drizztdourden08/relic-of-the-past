/* @layer bridge-wasm @kind logic */
import { NEAR_SHARE } from './storm.constants';
import { stormDice } from './storm-dice';

const isPicked = (round: number): boolean => stormDice(round, 1) < NEAR_SHARE;

const isNearRound = (round: number): boolean => isPicked(round) && !isPicked(round - 1);

export { isNearRound };
