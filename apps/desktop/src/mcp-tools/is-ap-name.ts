/* @layer renderer-app @kind logic */
import { AP_LOCATION_NAMES } from '@rotp/randomizer';
import { normalizeApName } from './normalize-ap-name';

const isApName = (name: string): boolean =>
  Object.values(AP_LOCATION_NAMES).some((label) => label.toLowerCase() === normalizeApName(name));

export { isApName };
