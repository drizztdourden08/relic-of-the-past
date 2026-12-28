/* @layer shared-run @kind logic */
import { WORD_BITS } from './sha256.constants';

const rotr = (value: number, by: number): number => (value >>> by) | (value << (WORD_BITS - by));

export { rotr };
