/* @layer shared-game @kind logic */
import { printRef } from '../../../tokens/print-ref';
import type { Token } from '../../../types';
import { refsOf } from './refs-of';

const addedRefs = (before: Token[], after: Token[]): Map<string, number> => {
  const counts = new Map<string, number>();
  const count = (tokens: Token[], step: number): void => {
    for (const ref of refsOf(tokens)) counts.set(printRef(ref), (counts.get(printRef(ref)) ?? 0) + step);
  };
  count(after, 1);
  count(before, -1);
  return counts;
};

export { addedRefs };
