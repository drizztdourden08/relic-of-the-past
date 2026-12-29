/* @layer bridge-wasm @kind logic */
import { needPartMet } from './need-part-met';
import type { Possessions } from './route.type';

const needMet = (need: string, has: Possessions): boolean => need.split('+').every((part) => needPartMet(part, has));

export { needMet };
