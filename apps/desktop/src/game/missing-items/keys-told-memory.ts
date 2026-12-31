/* @layer bridge-wasm @kind logic */
import { KEYS_TOLD_KEY } from './missing-items.constants';

const keyOf = (profileId: string): string => `${KEYS_TOLD_KEY}.${profileId}`;

const keysToldMemory = {
  read: (profileId: string): string | null => localStorage.getItem(keyOf(profileId)),
  keep: (profileId: string, told: string): void => { localStorage.setItem(keyOf(profileId), told); },
};

export { keysToldMemory };
