/* @layer shared-run @kind constants */
const REPLAY = { ticks: 0, runs: 1, runCount: 2, checks: 3, checkCount: 4 } as const;

const RUN_WORDS = 2;

const CHECK_WORDS = 3;

const TICKS_PER_CHECK = 60;

const FRAMES_PER_SECOND = 60.0988;

export { CHECK_WORDS, FRAMES_PER_SECOND, REPLAY, RUN_WORDS, TICKS_PER_CHECK };
