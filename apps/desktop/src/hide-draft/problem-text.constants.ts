/* @layer renderer-app @kind constants */
import type { RoundProblem } from '@app/stores/hide-store';

const TOLD_PROBLEMS: ReadonlySet<RoundProblem> = new Set(['no-game', 'seed-in-play', 'vanilla-safe', 'timed-run', 'bad-name']);

export { TOLD_PROBLEMS };
