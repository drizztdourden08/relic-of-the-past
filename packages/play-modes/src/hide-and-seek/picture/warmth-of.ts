/* @layer package @kind logic */
type Warmth = 'warmer' | 'colder' | 'same';

const warmthOf = (before: number | null, now: number | null): Warmth => {
  if (before === null || now === null || before === now) return 'same';
  return now < before ? 'warmer' : 'colder';
};

export { warmthOf };
export type { Warmth };
