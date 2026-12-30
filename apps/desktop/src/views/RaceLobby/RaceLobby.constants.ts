/* @layer renderer-components @kind constants */
import type { RaceLobbyState } from '@rotp/race-lobby';

const BEFORE_RACE: readonly RaceLobbyState['phase'][] = ['open', 'generating', 'countdown', 'failed'];

const LAST_STOP = /\.$/;

const DAY_MS = 24 * 60 * 60 * 1000;

export { BEFORE_RACE, DAY_MS, LAST_STOP };
