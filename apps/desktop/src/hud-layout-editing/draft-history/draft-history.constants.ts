/* @layer renderer-components @kind constants */
import type { DraftHistory } from './draft-history.type';

const GROUP_MS = 600;
const HISTORY_CAP = 200;
const EMPTY_HISTORY: DraftHistory = { past: [], present: null, future: [], stamp: 0 };

export { EMPTY_HISTORY, GROUP_MS, HISTORY_CAP };
