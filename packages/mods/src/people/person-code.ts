/* @layer packages @kind logic */
import { LOW_CODES } from './mod-people.constants';

const personCode = (number: number): number => number + Math.floor(number / LOW_CODES);

export { personCode };
