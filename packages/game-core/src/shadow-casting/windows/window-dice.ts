/* @layer bridge-wasm @kind logic */
import { seedOf } from './seed-of';
import { HASH } from './windows.constants';

const windowDice = (seed: number, throwNumber: number): number => seedOf(`${String(throwNumber)}/${String(seed)}/${String(throwNumber)}`) / HASH.range;

export { windowDice };
