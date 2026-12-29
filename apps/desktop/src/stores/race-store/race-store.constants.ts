/* @layer renderer-stores @kind constants */
import type { RaceStore } from './race-store.type';

const RACE_STORE_AT_REST: RaceStore = { phase: 'none', startsAt: null, mismatch: [] };

export { RACE_STORE_AT_REST };
