/* @layer bridge-wasm @kind logic */
import { needPartMet } from './need-part-met';
import { RABBIT_PREFIXES } from './route.constants';
import type { Possessions } from './route.type';

const rabbitMeets = (need: string, has: Possessions): boolean =>
  need.split('+').every((part) => part === '' || (RABBIT_PREFIXES.some((prefix) => part.startsWith(prefix)) && needPartMet(part, has)));

export { rabbitMeets };
