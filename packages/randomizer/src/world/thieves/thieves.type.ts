/* @layer shared-game @kind types */
import type { RangeField, SettingFields, SwitchField } from '../setting-pattern';

interface ThiefFields extends SettingFields {
  beatable: SwitchField;
  health: RangeField;
  takes: SwitchField;
  rupees: RangeField;
  bombs: RangeField;
  arrows: RangeField;
}

interface ThiefTakes {
  rupees: number;
  bombs: number;
  arrows: number;
}

interface SeedThieves {
  health?: number;
  takes?: ThiefTakes;
}

export type { SeedThieves, ThiefFields };
