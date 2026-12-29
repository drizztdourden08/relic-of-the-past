/* @layer package @kind logic */
import { seededShare } from './seeded-share';

const shuffled = (values: readonly string[], seed: string): string[] => values
  .map((value) => ({ value, share: seededShare(seed, `order:${value}`) }))
  .sort((one, other) => one.share - other.share)
  .map(({ value }) => value);

export { shuffled };
