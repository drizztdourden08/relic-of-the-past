/* @layer renderer-components @kind constants */
import type { LineWork, SetWork } from './line-work.type';

const NO_WORK: LineWork = { tokens: null, past: [], future: [], at: 0 };
const NO_SET_WORK: SetWork = {};
const STEP_MS = 500;
const MAX_STEPS = 200;
const LINE_DRAFTS_PREFIX = 'language-editor:unsaved-lines:';

export { LINE_DRAFTS_PREFIX, MAX_STEPS, NO_SET_WORK, NO_WORK, STEP_MS };
