/* @layer package @kind logic */
import type { Warmth } from './picture.type';

const warmthOf = (before: number | null, now: number | null): Warmth => {
  if (before === null || now === null || before === now) return 'same';
  return now < before ? 'warmer' : 'colder';
};

export { warmthOf };
