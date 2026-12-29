/* @layer bridge-wasm @kind logic */
import { evaluateRequirement, getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import type { Possessions } from './route.type';

const eventOpens = (id: string, { items, done }: Possessions): boolean => {
  if (done.has(id as CheckId)) return true;
  const { requirements } = getCheck(id as CheckId);
  return requirements !== undefined && evaluateRequirement(requirements, items, done);
};

export { eventOpens };
