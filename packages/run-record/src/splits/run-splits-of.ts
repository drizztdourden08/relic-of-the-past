/* @layer shared-run @kind logic */
import type { SplitDef } from '../record/run-record.type';
import type { SplitList } from './split.type';
import { withFinish } from './with-finish';

const runSplitsOf = (list: SplitList): SplitDef[] =>
  withFinish(list.splits)
    .filter((split) => split.off !== true)
    .map(({ id, name, event }) => ({ id, name, event }));

export { runSplitsOf };
