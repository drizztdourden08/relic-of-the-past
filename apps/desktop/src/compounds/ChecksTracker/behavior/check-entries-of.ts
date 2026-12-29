/* @layer renderer-components @kind logic */
import { sharedPlaceOf, shownItemsOf } from '@rotp/game-data';
import type { CheckRecord, RunContext } from '@rotp/game-data';
import type { CheckEntry } from '../ChecksTracker.type';

const entriesOfCheck = (check: CheckRecord, run: RunContext | undefined, expand: boolean): CheckEntry[] =>
  shownItemsOf({ check, run, expand }).map((item, at) => ({ key: `${check.id}__${at}`, check, item }));

const checkEntriesOf = (checks: readonly CheckRecord[], run: RunContext | undefined, expand: boolean): CheckEntry[] => {
  const gifts = new Map<string, CheckEntry[]>();
  return checks.flatMap((check) => {
    const place = sharedPlaceOf(check);
    const count = place === undefined ? undefined : run?.places?.get(place);
    const entries = entriesOfCheck(check, run, expand && count === undefined);
    if (place === undefined || count === undefined) return entries;
    const known = gifts.get(place);
    known?.push(...entries);
    if (known !== undefined) return [];
    gifts.set(place, entries);
    return [{ key: place, check, gathered: { place, count, gifts: entries } }];
  });
};

export { checkEntriesOf };
