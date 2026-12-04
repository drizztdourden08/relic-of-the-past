/* @layer renderer-app @kind logic */
import { AP_LOCATION_IDS, AP_LOCATION_NAMES, checkIdOfLocation } from '@rotp/randomizer';
import type { CheckId } from '@rotp/game-data';

const NEAR_MATCH_LIMIT = 8;

const normalized = (text: string): string => text.trim().toLowerCase();

const apNames = (): readonly string[] => Object.values(AP_LOCATION_NAMES);

const nearMatches = (name: string): readonly string[] => {
  const wanted = normalized(name);
  const words = wanted.split(/[^a-z0-9]+/).filter((word) => word.length > 1);
  return apNames()
    .filter((candidate) => {
      const lowered = candidate.toLowerCase();
      return lowered.includes(wanted) || words.some((word) => lowered.includes(word));
    })
    .slice(0, NEAR_MATCH_LIMIT);
};

const checkIdOfApName = (name: string): CheckId | undefined => {
  const wanted = normalized(name);
  const entry = Object.entries(AP_LOCATION_NAMES).find(([, label]) => label.toLowerCase() === wanted);
  if (entry === undefined) return undefined;
  const apId = Number(entry[0]);
  const key = Object.keys(AP_LOCATION_IDS).find((candidate) => AP_LOCATION_IDS[candidate as keyof typeof AP_LOCATION_IDS] === apId);
  return key === undefined ? undefined : checkIdOfLocation(key);
};

const isApName = (name: string): boolean => apNames().some((label) => label.toLowerCase() === normalized(name));

export { checkIdOfApName, isApName, nearMatches };
