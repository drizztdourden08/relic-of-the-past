/* @layer shared-game @kind types */
import type { Rng } from '../../rng';
import type { SettingRange } from '../setting-pattern';
import type { EntranceGroups, SeedEntrances } from './entrances.type';

interface Draw {
  rng: Rng;
  groups: EntranceGroups;
  move: SettingRange;
  isGood?: (moved: SeedEntrances) => boolean;
}

export type { Draw };
