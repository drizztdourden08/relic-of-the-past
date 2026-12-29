/* @layer bridge-wasm @kind logic */
import type { HideGame } from '@rotp/play-modes';

const CLOCK_STEP_MS = 250;

const shownOf = ({ round, players, end, now }: HideGame): string => JSON.stringify([round, players, end, Math.floor(now / CLOCK_STEP_MS)]);

const sameMoment = (one: HideGame | null, other: HideGame): boolean => one !== null && shownOf(one) === shownOf(other);

export { sameMoment };
