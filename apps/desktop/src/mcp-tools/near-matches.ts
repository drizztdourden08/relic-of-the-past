/* @layer renderer-app @kind logic */
import { AP_LOCATION_NAMES } from '@rotp/randomizer';
import { NEAR_MATCH_LIMIT } from './ap-location-lookup.constants';
import { normalizeApName } from './normalize-ap-name';

const nearMatches = (name: string): readonly string[] => {
  const wanted = normalizeApName(name);
  const words = wanted.split(/[^a-z0-9]+/).filter((word) => word.length > 1);
  return Object.values(AP_LOCATION_NAMES)
    .filter((candidate) => {
      const lowered = candidate.toLowerCase();
      return lowered.includes(wanted) || words.some((word) => lowered.includes(word));
    })
    .slice(0, NEAR_MATCH_LIMIT);
};

export { nearMatches };
