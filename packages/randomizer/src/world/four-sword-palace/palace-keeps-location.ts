/* @layer shared-game @kind logic */
import { PALACE_LOCATIONS } from './four-sword-palace.constants';
import type { LocationKey } from '../location-key.type';
import type { WorldOptions } from '../world.type';

const palaceKeepsLocation = (options: WorldOptions, key: LocationKey): boolean =>
  options.fourSwordPalace === true || !PALACE_LOCATIONS.has(key);

export { palaceKeepsLocation };
