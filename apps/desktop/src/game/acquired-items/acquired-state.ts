/* @layer bridge-wasm @kind logic */
import type { AcquiredState } from './acquired-items.type';

const acquiredState: AcquiredState = { profileId: null, record: null, opened: false, settle: true, unfollow: null };

export { acquiredState };
