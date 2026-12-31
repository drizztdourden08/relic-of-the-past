/* @layer shared-game @kind types */
import type { CapacityProfile } from '../capacity/capacity-profile.type';
import type { EnemyNumbers } from '../enemy-numbers';
import type { PickField, SettingFields } from '../setting-pattern';

type TrackerTells = 'everything' | 'revealed' | 'kinds' | 'places' | 'counts';

interface TrackerTellsFields extends SettingFields {
  tells: PickField;
}

interface KindSources {
  stats: { capacity: CapacityProfile };
  enemyNumbers?: EnemyNumbers;
}

export type { KindSources, TrackerTells, TrackerTellsFields };
