/* @layer shared-game @kind types */
import type { PickField, RangeField, SettingShares, SharesField, TicksField, ValuesOfFields } from '../setting-pattern';

type BushFields = { way: PickField; contents: SharesField; ambush: RangeField; enemies: TicksField };

type BushCommon = Record<never, never>;

type BushSetting = ValuesOfFields<BushFields>;

interface BushRules {
  way: 'original' | 'moved' | 'custom';
  contents: SettingShares;
  ambush: number;
  enemies: readonly string[];
}

interface SeedBushes {
  seed: number;
  light: BushRules;
  dark: BushRules;
}

export type { BushCommon, BushFields, BushRules, BushSetting, SeedBushes };
