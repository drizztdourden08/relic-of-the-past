/* @layer bridge-wasm @kind logic */
import { AP_LOCATION_IDS, AP_LOCATION_NAMES } from '@rotp/randomizer';
import type { LocationKey } from '@rotp/randomizer';

const locationKeyOfApName = (name: string): LocationKey | undefined => {
  const wanted = name.trim().toLowerCase();
  const entry = Object.entries(AP_LOCATION_NAMES).find(([, label]) => label.toLowerCase() === wanted);
  if (entry === undefined) return undefined;
  const apId = Number(entry[0]);
  return (Object.keys(AP_LOCATION_IDS) as LocationKey[]).find((key) => AP_LOCATION_IDS[key] === apId);
};

export { locationKeyOfApName };
