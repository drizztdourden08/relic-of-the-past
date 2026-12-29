/* @layer shared-game @kind types */
import type { LocationKey } from '../../world/location-key';
import type { GiverTextKey } from './giver-texts/giver-texts.type';

interface GiverLine {
  messageId: number;
  location: LocationKey;
  says: GiverTextKey;
  room?: number;
  beforeSale?: boolean;
}

export type { GiverLine };
