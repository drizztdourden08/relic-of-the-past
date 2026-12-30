/* @layer bridge-wasm @kind logic */
import { needPartMet } from './need-part-met';
import { RABBIT, RABBIT_PREFIXES } from './route.constants';
import type { Possessions } from './route.type';

const rabbitMeets = (need: string, has: Possessions): boolean => {
  const parts = need.split('+').filter((part) => part !== '');
  const isDoneAsRabbit = parts.includes(RABBIT);
  const isForRabbit = (part: string): boolean => isDoneAsRabbit || RABBIT_PREFIXES.some((prefix) => part.startsWith(prefix));
  return parts.every((part) => isForRabbit(part) && needPartMet(part, has));
};

export { rabbitMeets };
