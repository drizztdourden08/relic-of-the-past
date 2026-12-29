/* @layer renderer-components @kind constants */
import type { RaceAllow } from '@rotp/run-record';

const ALLOW_KEYS: readonly (keyof RaceAllow)[] = ['states', 'turbo', 'cheats', 'pause', 'path'];

export { ALLOW_KEYS };
