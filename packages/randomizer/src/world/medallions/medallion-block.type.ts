/* @layer shared-game @kind types */
import type { PickField, SwitchField, TicksField, ValuesOfFields } from '../setting-pattern';

type MedallionFields = { way: PickField; which: PickField; drawn: TicksField };

type MedallionCommon = { same: SwitchField; sign: PickField };

type MedallionPlaceSetting = ValuesOfFields<MedallionFields>;

export type { MedallionCommon, MedallionFields, MedallionPlaceSetting };
