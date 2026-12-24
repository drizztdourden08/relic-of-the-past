/* @layer bridge-wasm @kind logic */
import { LONGEST_GAP_MS } from './play-clock.constants';
import type { PlayClock } from './play-clock.type';

const uncountedMs = ({ countedAt }: PlayClock): number => Math.min(performance.now() - countedAt, LONGEST_GAP_MS);

export { uncountedMs };
