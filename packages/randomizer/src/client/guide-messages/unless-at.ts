/* @layer bridge-wasm @kind logic */
import type { GuideTextKey } from '../../receipt-text/guide-lines';
import type { LocationKey } from '../../world/location-key';
import type { GuideSays } from './guide-messages.type';

const unlessAt = (place: LocationKey, told: ReadonlySet<string>, says: GuideTextKey): GuideSays => ({ locations }) => {
  const item = locations[place];
  return item === undefined || told.has(item) ? undefined : says;
};

export { unlessAt };
