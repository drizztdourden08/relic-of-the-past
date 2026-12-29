/* @layer shared-together @kind logic */
import { LOADED, OWN_BITS, PLACE, SWORD_AWAY } from './progress.constants';
import { wordAt } from './word-at';

const secretsAt = (block: Uint8Array, at: number): number | null => {
  const isHere = Math.floor((at - PLACE.secrets) / 2) === wordAt(block, LOADED.area);
  return isHere ? block[LOADED.areaSecrets + (at % 2)] ?? 0 : null;
};

const sharedValue = (block: Uint8Array, at: number): number | null => {
  if (at >= PLACE.secrets) return secretsAt(block, at);
  if (at === PLACE.rupees) return wordAt(block, at);
  const value = block[at] ?? 0;
  if (at === PLACE.sword && value === SWORD_AWAY) return null;
  return value & ~(OWN_BITS[at] ?? 0);
};

export { sharedValue };
