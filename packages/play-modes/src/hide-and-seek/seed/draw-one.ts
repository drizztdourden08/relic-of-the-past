/* @layer package @kind logic */
import { seededShare } from './seeded-share';

const drawOne = (values: readonly string[], seed: string, use: string): string | null => (
  values[Math.floor(seededShare(seed, use) * values.length)] ?? null
);

export { drawOne };
