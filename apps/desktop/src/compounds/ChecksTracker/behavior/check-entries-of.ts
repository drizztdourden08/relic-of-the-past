/* @layer renderer-components @kind logic */
import { shownItemsOf } from '@rotp/game-data';
import type { CheckRecord, RunContext } from '@rotp/game-data';
import type { CheckEntry } from '../ChecksTracker.type';

const checkEntriesOf = (checks: readonly CheckRecord[], run: RunContext | undefined, expand: boolean): CheckEntry[] =>
  checks.flatMap((check) =>
    shownItemsOf({ check, run, expand }).map((item, at) => ({ key: `${check.id}__${at}`, check, item })));

export { checkEntriesOf };
