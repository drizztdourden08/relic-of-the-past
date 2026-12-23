/* @layer renderer-components @kind constants */
const SCREEN_ROOT = 'screen';
const NOTICES_ROOT = 'notices.node';
const NOTICES_MISSING_REASON = 'notices-missing';
const FIRST_VERSION = '1.0.0';
const SHOWN_PROBLEMS = 5;

const PROBLEM_ROOTS: readonly { part: string; root: string }[] = [
  { part: 'notices', root: NOTICES_ROOT },
  { part: 'streamer', root: 'streamer' },
  { part: 'menu', root: 'menu.shell' },
  { part: 'quick', root: 'quick.root' },
];

export { FIRST_VERSION, NOTICES_MISSING_REASON, NOTICES_ROOT, PROBLEM_ROOTS, SCREEN_ROOT, SHOWN_PROBLEMS };
