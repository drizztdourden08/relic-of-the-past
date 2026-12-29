/* @layer shared-together @kind logic */
import { FLAG_PLACES } from './flag-places.constants';
import { READ_BYTES } from './progress.constants';
import { sharedValue } from './shared-value';

const continues = (kept: Uint8Array, now: Uint8Array): boolean =>
  kept.length === READ_BYTES && FLAG_PLACES.every((at) => ((sharedValue(kept, at) ?? 0) & ~(now[at] ?? 0)) === 0);

export { continues };
