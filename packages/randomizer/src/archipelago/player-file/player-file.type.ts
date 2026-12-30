/* @layer shared-game @kind types */
import type { DeliverableSets } from '../../world/fill/fill-options-from-snapshot';
import type { RandomizerOptionsSnapshot } from '../../world/options.type';
import type { RacePlayerBlock } from '../slot-data.type';

interface PlayerFileInput {
  slotName?: string;
  options: RandomizerOptionsSnapshot;
  seedText?: string;
  appVersion?: string;
  preRolled?: Record<string, unknown>;
  deliverable?: DeliverableSets;
  deathLink?: boolean;
  race?: RacePlayerBlock;
  isPacked?: boolean;
}

export type { PlayerFileInput };
