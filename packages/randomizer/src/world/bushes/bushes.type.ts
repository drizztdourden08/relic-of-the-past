/* @layer shared-game @kind types */
import type { PickField, SettingShares, SharesField, TicksField, ValuesOfFields } from '../setting-pattern';

type BushFields = { way: PickField; contents: SharesField; enemies: TicksField };

type BushCommon = Record<never, never>;

type BushSetting = ValuesOfFields<BushFields>;

interface BushRules {
  way: 'original' | 'moved' | 'custom';
  contents: SettingShares;
  enemies: readonly string[];
}

interface SeedBushes {
  seed: number;
  light: BushRules;
  dark: BushRules;
}

export type { BushCommon, BushFields, BushRules, BushSetting, SeedBushes };
