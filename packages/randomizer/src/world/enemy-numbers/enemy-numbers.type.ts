/* @layer shared-game @kind types */
import type { PickField, RangeField, SettingFields, SwitchField, NumberField } from '../setting-pattern';

type EnemyGroupId = 'small' | 'soldiers' | 'large' | 'bosses';

interface PercentFields extends SettingFields {
  percent: RangeField;
}

interface HarmCommon extends SettingFields {
  mail: PickField;
  limited: SwitchField;
  most: NumberField;
}

interface MailShares {
  blue: number;
  red: number;
}

interface HeartsAsked {
  light: number;
  dark: number;
  bosses: number;
}

interface UsualHit {
  hearts: number;
  survived: number;
}

type GroupPercents = Readonly<Record<EnemyGroupId, number>>;

interface EnemyNumbers {
  health: GroupPercents;
  harm: GroupPercents;
  mail?: MailShares;
  mostHearts?: number;
  hearts: HeartsAsked;
}

export type { EnemyGroupId, EnemyNumbers, GroupPercents, HarmCommon, HeartsAsked, MailShares, PercentFields, UsualHit };
