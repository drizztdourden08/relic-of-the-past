/* @layer shared-game @kind logic */
import type { LocationKey } from '../../location-key';
import { ORIGINAL_PRIZES } from '../places';
import type { MinigameWorld } from './minigame-world.type';

const originalPrizes: ReadonlySet<LocationKey> = new Set(ORIGINAL_PRIZES);

/** False for a prize of the original game that the settings took out. */
const minigameKeepsLocation = (minigames: MinigameWorld | undefined, key: LocationKey): boolean =>
  minigames === undefined || !originalPrizes.has(key) || minigames.present.includes(key);

export { minigameKeepsLocation };
