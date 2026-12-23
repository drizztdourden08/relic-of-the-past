/* @layer renderer-app @kind logic */
import { AP_LOCATION_IDS, AP_LOCATION_NAMES, checkIdOfLocation } from '@rotp/randomizer';
import type { CheckId } from '@rotp/game-data';
import { normalizeApName } from './normalize-ap-name';

const checkIdOfApName = (name: string): CheckId | undefined => {
  const wanted = normalizeApName(name);
  const entry = Object.entries(AP_LOCATION_NAMES).find(([, label]) => label.toLowerCase() === wanted);
  if (entry === undefined) return undefined;
  const apId = Number(entry[0]);
  const key = Object.keys(AP_LOCATION_IDS).find((candidate) => AP_LOCATION_IDS[candidate as keyof typeof AP_LOCATION_IDS] === apId);
  return key === undefined ? undefined : checkIdOfLocation(key);
};

export { checkIdOfApName };
