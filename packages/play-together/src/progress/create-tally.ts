/* @layer shared-together @kind logic */
import type { ProgressTally, SharedPlace } from './progress.type';
import { sharedValue } from './shared-value';

const createTally = (places: readonly SharedPlace[]): ProgressTally => {
  const followed = places.filter(({ merge }) => merge !== 'either');
  const last = new Map<number, number>();
  const reached = new Map<number, number>();

  const note = (block: Uint8Array): void => {
    for (const { at, merge } of followed) {
      const value = sharedValue(block, at);
      if (value === null) continue;
      last.set(at, value);
      if (merge === 'highest' || !reached.has(at)) reached.set(at, Math.max(value, reached.get(at) ?? 0));
    }
  };

  return {
    restart: (block) => {
      reached.clear();
      note(block);
    },
    note,
    rise: (changes) => {
      for (const { at, value } of changes) reached.set(at, (reached.get(at) ?? 0) + value);
    },
    reach: (at, value) => { reached.set(at, value); },
    last: (at) => last.get(at) ?? null,
    reached: (at) => reached.get(at) ?? 0,
  };
};

export { createTally };
