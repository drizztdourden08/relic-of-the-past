/* @layer shared-game @kind types */
import type { CapacityProfile } from '../capacity/capacity-profile.type';
import type { DifficultySetting } from '../difficulty/difficulty.type';
import type { ProgressiveFamilyId, ProgressiveModeSetting, ProgressiveSetting } from '../progressive/progressive.type';
import type { RangeField, SettingRange, SwitchField, TicksField } from '../setting-pattern';

type GearFields = Record<never, never>;

type GearCount = 'hearts' | 'bottles' | 'bombbag' | 'quiver' | 'magic' | 'bombs' | 'arrows' | 'rupees' | 'more';

type GearRange = ProgressiveFamilyId | GearCount;

type GearCommon = Record<GearRange, RangeField> & { items: TicksField; contents: TicksField; extra: SwitchField };

type GearLevels = Readonly<Record<GearRange, number>>;

type GearRanges = Readonly<Record<GearRange, SettingRange>>;

interface GearWorld {
  progressiveTiers: ProgressiveSetting;
  progressiveModes: ProgressiveModeSetting;
  capacity: CapacityProfile;
  capacityProgressive: boolean;
  difficulty: DifficultySetting;
}

export type { GearCommon, GearFields, GearLevels, GearRange, GearRanges, GearWorld };
