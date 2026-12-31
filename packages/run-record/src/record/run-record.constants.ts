/* @layer shared-run @kind constants */
import type { RunCounts, RunMark } from './run-record.type';

const RUN_VERSION = 1;

const EMPTY_COUNTS: RunCounts = { deaths: 0, saveQuits: 0, resets: 0, stateSaves: 0, stateLoads: 0 };

const RUN_MARKS: readonly RunMark[] = ['states', 'turbo', 'cheats', 'mods', 'dev-tools', 'save-edited', 'started-late', 'copied', 'crash', 'rules-changed', 'race-ended'];

export { EMPTY_COUNTS, RUN_MARKS, RUN_VERSION };
