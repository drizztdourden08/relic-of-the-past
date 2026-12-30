/* @layer shared-game @kind types */
import type { PickField, RangeField, SettingFields, SwitchField } from '../setting-pattern';

type OneHitWhere = 'everywhere' | 'dungeons' | 'bosses';

interface OneHitFields extends SettingFields {
  where: PickField;
  minutes: RangeField;
  fairy: SwitchField;
  fall: SwitchField;
}

interface OneHit {
  where: OneHitWhere;
  minutes: number;
  fairySaves: boolean;
  fallCounts: boolean;
}

export type { OneHit, OneHitFields, OneHitWhere };
