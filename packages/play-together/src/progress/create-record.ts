/* @layer shared-together @kind logic */
import { countChanges } from './count-changes';
import { mergeOf } from './merge-of';
import { PLACES_END, START_CAUSE } from './progress.constants';
import type { ProgressChange, ProgressRecord, ShareChoices } from './progress.type';

const createRecord = (choices: ShareChoices): ProgressRecord => {
  const merged = new Uint8Array(PLACES_END);
  const changes = new Map<number, ProgressChange[]>();
  const latest = new Map<number, number>();
  let hasStart = false;

  const take = (change: ProgressChange): void => {
    const { at, value } = change;
    const now = merged[at] ?? 0;
    const merge = mergeOf(at, choices);
    if (merge === 'either') merged[at] = now | value;
    if (merge === 'highest') merged[at] = Math.max(now, value);
    if (merge === 'latest') latest.set(at, value);
    if (merge !== 'change' && merge !== 'steps') return;
    changes.set(at, [...(changes.get(at) ?? []), change]);
    hasStart ||= change.causes.includes(START_CAUSE);
  };

  return {
    add: ({ changes: news }) => news.forEach(take),
    merged: (at) => merged[at] ?? 0,
    total: (at) => Math.max(0, countChanges(changes.get(at) ?? [])),
    latest: (at) => latest.get(at) ?? null,
    hasStart: () => hasStart,
  };
};

export { createRecord };
