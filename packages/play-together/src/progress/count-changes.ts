/* @layer shared-together @kind logic */
import type { ProgressChange } from './progress.type';

const countChanges = (changes: readonly ProgressChange[]): number => {
  const known = new Map<number, ProgressChange>();
  let total = 0;
  for (const change of changes) {
    const { causes } = change;
    const earlier = new Set(causes.flatMap((cause) => known.get(cause) ?? []));
    const isRepeat = causes.length > 0 && causes.every((cause) => known.has(cause));
    const counted = [...earlier].reduce((sum, { value }) => sum + value, 0);
    if (!isRepeat) total += change.value - counted;
    for (const cause of causes) if (!known.has(cause)) known.set(cause, change);
  }
  return total;
};

export { countChanges };
