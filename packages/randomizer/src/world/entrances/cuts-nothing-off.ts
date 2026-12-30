/* @layer shared-game @kind logic */
import { movedPassagesOf } from './moved-passages-of';
import { regionsInReach } from './regions-in-reach';
import type { SeedEntrances } from './entrances.type';

const cutsNothingOff = (before: SeedEntrances, drawn: SeedEntrances): boolean => {
  const reached = regionsInReach(movedPassagesOf([...before, ...drawn]));
  return [...regionsInReach(movedPassagesOf(before))].every((region) => reached.has(region));
};

export { cutsNothingOff };
