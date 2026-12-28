/* @layer shared-run @kind logic */
import type { RunRecord } from '../record/run-record.type';

const saveGame = (run: RunRecord): RunRecord => ({ ...run, savedSplits: run.taken.map(({ id }) => id) });

export { saveGame };
