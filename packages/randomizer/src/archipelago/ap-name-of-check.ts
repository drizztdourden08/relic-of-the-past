/* @layer shared-game @kind logic */
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from './ap-ids.constants';

const apNameOfCheck = (checkId: string): string | undefined => {
  const apId = (AP_LOCATION_IDS as Readonly<Record<string, number | undefined>>)[checkId];
  return apId === undefined ? undefined : AP_LOCATION_NAMES[apId];
};

export { apNameOfCheck };
