/* @layer shared-game @kind logic */
import type { TellerPrice } from './teller.type';

const priceNow = ({ first, step, last }: TellerPrice, sold: number): number => Math.min(last, first + step * sold);

export { priceNow };
