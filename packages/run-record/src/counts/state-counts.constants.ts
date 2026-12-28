/* @layer shared-run @kind constants */
import type { StateCounts } from './state-counts.type';

const EMPTY_STATE_COUNTS: StateCounts = { saves: 0, loads: 0, lastSaveAt: null, lastLoadAt: null };

export { EMPTY_STATE_COUNTS };
